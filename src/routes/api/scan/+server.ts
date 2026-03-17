import { json, error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import type { Finding, KillChainPhase, PhaseResult, ScanReport, ServerInfo } from '$lib/types/scanner';

// ─── Helpers ─────────────────────────────────────────────────────────────────

function normaliseUrl(raw: string): URL {
	const str = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
	let url: URL;
	try {
		url = new URL(str);
	} catch {
		throw new Error('Invalid URL – please enter a valid domain or URL');
	}
	if (!['http:', 'https:'].includes(url.protocol)) {
		throw new Error('Only HTTP/HTTPS targets are supported');
	}
	// SSRF guard
	const h = url.hostname;
	const blocked = [
		/^127\./,
		/^10\./,
		/^172\.(1[6-9]|2\d|3[01])\./,
		/^192\.168\./,
		/^169\.254\./,
		/^::1$/,
		/^0\.0\.0\.0$/,
		/^localhost$/i,
		/^\[::1\]$/
	];
	for (const re of blocked) {
		if (re.test(h)) throw new Error('Private / internal addresses are not allowed');
	}
	return url;
}

async function fetchTarget(href: string, timeout = 12000): Promise<Response> {
	const ac = new AbortController();
	const timer = setTimeout(() => ac.abort(), timeout);
	try {
		const res = await fetch(href, {
			signal: ac.signal,
			redirect: 'follow',
			headers: {
				'User-Agent': 'Mozilla/5.0 (compatible; BugBountyScanner/1.0)',
				Accept: 'text/html,application/xhtml+xml,*/*;q=0.8',
				'Accept-Language': 'en-US,en;q=0.5'
			}
		});
		clearTimeout(timer);
		return res;
	} catch (e) {
		clearTimeout(timer);
		throw e;
	}
}

async function dohLookup(name: string, type: string): Promise<{ Answer?: { type: number; data: string; name: string }[] }> {
	try {
		const res = await fetch(`https://dns.google/resolve?name=${encodeURIComponent(name)}&type=${type}`, {
			headers: { Accept: 'application/dns-json' }
		});
		return res.json();
	} catch {
		return {};
	}
}

function makeId(phase: KillChainPhase, slug: string) {
	return `${phase}-${slug}`;
}

// ─── Phase 1 – Reconnaissance ────────────────────────────────────────────────

async function runRecon(url: URL, response: Response, body: string): Promise<Finding[]> {
	const findings: Finding[] = [];
	const h = response.headers;
	const domain = url.hostname;

	// Server banner
	const server = h.get('server');
	if (server) {
		const hasVer = /[\d.]{3,}/.test(server);
		findings.push({
			id: makeId('recon', 'server-header'),
			phase: 'recon',
			severity: hasVer ? 'low' : 'info',
			title: hasVer ? 'Server Version Disclosure' : 'Server Technology Disclosed',
			description: hasVer
				? 'The Server header reveals both the web server software and version, enabling targeted CVE exploitation.'
				: 'The Server header reveals the web server software.',
			evidence: `Server: ${server}`,
			remediation:
				'Apache: ServerTokens Prod  |  Nginx: server_tokens off  |  IIS: remove via URL Rewrite',
			cwe: 'CWE-200',
			owasp: 'A05:2021 – Security Misconfiguration'
		});
	} else {
		findings.push({
			id: makeId('recon', 'server-hidden'),
			phase: 'recon',
			severity: 'info',
			title: 'Server Header Suppressed ✓',
			description: 'Server header is not exposed — good defensive practice.',
			remediation: 'N/A'
		});
	}

	// X-Powered-By
	const poweredBy = h.get('x-powered-by');
	if (poweredBy) {
		findings.push({
			id: makeId('recon', 'xpoweredby'),
			phase: 'recon',
			severity: 'low',
			title: 'Backend Technology Disclosed via X-Powered-By',
			description: 'Exposes backend technology stack, aiding targeted framework-specific attacks.',
			evidence: `X-Powered-By: ${poweredBy}`,
			remediation: 'Express: app.disable("x-powered-by")  |  PHP: expose_php = Off in php.ini',
			cwe: 'CWE-200',
			owasp: 'A05:2021 – Security Misconfiguration'
		});
	}

	// ASP.NET version headers
	const aspVer = h.get('x-aspnet-version') || h.get('x-aspnetmvc-version');
	if (aspVer) {
		findings.push({
			id: makeId('recon', 'aspnet-version'),
			phase: 'recon',
			severity: 'medium',
			title: 'ASP.NET Framework Version Disclosure',
			description: 'Version number enables targeting known ASP.NET-specific vulnerabilities.',
			evidence: `X-AspNet-Version: ${aspVer}`,
			remediation:
				'Add <httpRuntime enableVersionHeader="false"/> in web.config under <system.web>',
			cwe: 'CWE-200',
			owasp: 'A05:2021 – Security Misconfiguration'
		});
	}

	// Technology fingerprinting
	if (body.includes('wp-content/') || body.includes('wp-json/')) {
		const verMatch = body.match(/wordpress[/\s]+(\d+\.\d+[\d.]*)/i);
		findings.push({
			id: makeId('recon', 'wordpress'),
			phase: 'recon',
			severity: verMatch ? 'medium' : 'info',
			title: verMatch ? `WordPress Version Disclosed (${verMatch[1]})` : 'WordPress CMS Detected',
			description: verMatch
				? `WordPress ${verMatch[1]} is disclosed. Correlate with WPScan for known CVEs.`
				: 'WordPress detected. Attack surface includes /wp-login.php, xmlrpc.php, outdated plugins.',
			evidence: verMatch ? `Version string: ${verMatch[0]}` : 'wp-content/ paths in source',
			remediation:
				'Keep WordPress core, themes, and plugins current. Block /xmlrpc.php. Rename /wp-admin.',
			references: ['https://wpscan.com', 'https://wordpress.org/support/article/hardening-wordpress/']
		});
	}

	if (body.toLowerCase().includes('/sites/default/') || body.toLowerCase().includes('drupal')) {
		findings.push({
			id: makeId('recon', 'drupal'),
			phase: 'recon',
			severity: 'info',
			title: 'Drupal CMS Detected',
			description: 'Check SA-CORE advisories and outdated modules (Drupalgeddon 2 – SA-CORE-2018-002).',
			evidence: 'Drupal indicators in source',
			remediation: 'Apply security advisories promptly: https://www.drupal.org/security',
			references: ['https://www.drupal.org/security']
		});
	}

	// Generator meta tag
	const genMatch = body.match(/<meta[^>]+name=["']generator["'][^>]+content=["']([^"']+)["']/i);
	if (genMatch) {
		findings.push({
			id: makeId('recon', 'generator-meta'),
			phase: 'recon',
			severity: 'info',
			title: 'CMS/Framework Revealed via Generator Meta Tag',
			description: 'Meta generator tag discloses the platform and optionally its version.',
			evidence: `<meta name="generator" content="${genMatch[1]}">`,
			remediation: 'Remove the generator meta tag from your CMS template output.',
			cwe: 'CWE-200'
		});
	}

	// Sensitive HTML comments
	const badComments = body.match(
		/<!--[\s\S]{0,500}?(password|secret|api.?key|token|todo|fixme|debug|internal|hack|vuln)[\s\S]{0,200}?-->/gi
	);
	if (badComments?.length) {
		findings.push({
			id: makeId('recon', 'html-comments'),
			phase: 'recon',
			severity: 'medium',
			title: `Sensitive Keywords Found in HTML Comments (${badComments.length})`,
			description:
				'HTML comments are visible to all users. Credentials, debug notes, or internal paths may leak.',
			evidence: badComments[0].substring(0, 300),
			remediation: 'Strip all HTML comments in production builds.',
			cwe: 'CWE-615',
			owasp: 'A05:2021 – Security Misconfiguration'
		});
	}

	// Debug / stack traces in body
	if (
		/stack trace|exception in thread|fatal error|var_dump\(|php warning|debug mode/i.test(body)
	) {
		findings.push({
			id: makeId('recon', 'debug-output'),
			phase: 'recon',
			severity: 'high',
			title: 'Debug Output / Stack Trace Visible in Production',
			description:
				'Debug information discloses internal paths, class names, and application logic to any visitor.',
			evidence: 'Debug indicator matched in page source',
			remediation: 'Set APP_DEBUG=false, display_errors=Off, hide stack traces from end-users.',
			cwe: 'CWE-1295',
			owasp: 'A05:2021 – Security Misconfiguration'
		});
	}

	// DNS analysis – SPF
	const spfData = await dohLookup(domain, 'TXT');
	const hasSPF = spfData.Answer?.some((r) => typeof r.data === 'string' && r.data.includes('v=spf1'));
	if (!hasSPF) {
		findings.push({
			id: makeId('recon', 'no-spf'),
			phase: 'recon',
			severity: 'medium',
			title: 'Missing SPF DNS Record – Email Spoofing Possible',
			description:
				'No SPF record means anyone can send email appearing to originate from this domain.',
			evidence: `No TXT v=spf1 record found for ${domain}`,
			remediation: 'Add TXT record: "v=spf1 include:your-mail-provider.com ~all"',
			cwe: 'CWE-290',
			references: ['https://tools.ietf.org/html/rfc7208']
		});
	}

	// DNS analysis – DMARC
	const dmarcData = await dohLookup(`_dmarc.${domain}`, 'TXT');
	const hasDMARC = dmarcData.Answer?.some(
		(r) => typeof r.data === 'string' && r.data.includes('v=DMARC1')
	);
	if (!hasDMARC) {
		findings.push({
			id: makeId('recon', 'no-dmarc'),
			phase: 'recon',
			severity: 'medium',
			title: 'Missing DMARC Policy – Phishing Via Spoofed Emails',
			description: 'Without DMARC, spoofed emails from this domain are not rejected by recipient mail servers.',
			evidence: `No DMARC record at _dmarc.${domain}`,
			remediation:
				'Add TXT at _dmarc: "v=DMARC1; p=reject; rua=mailto:dmarc@yourdomain.com; ruf=mailto:dmarc@yourdomain.com"',
			references: ['https://tools.ietf.org/html/rfc7489']
		});
	}

	// DKIM hint (we cannot enumerate selectors without knowing them)
	findings.push({
		id: makeId('recon', 'dns-summary'),
		phase: 'recon',
		severity: 'info',
		title: 'DNS Enumeration Complete',
		description: `Checked SPF, DMARC records for ${domain}. Manual DKIM selector enumeration recommended.`,
		evidence: `SPF: ${hasSPF ? '✓ Present' : '✗ Missing'}  |  DMARC: ${hasDMARC ? '✓ Present' : '✗ Missing'}`,
		remediation: 'Review all DNS records periodically for stale entries and email authentication gaps.'
	});

	return findings;
}

// ─── Phase 2 – Weaponization ─────────────────────────────────────────────────

async function runWeaponization(_url: URL, body: string): Promise<Finding[]> {
	const findings: Finding[] = [];

	// jQuery version detection
	const jqMatch =
		body.match(/jquery[.\-/](\d+\.\d+[\d.]*)(\.min)?\.js/i) ||
		body.match(/jQuery v([\d.]+)/i);
	if (jqMatch) {
		const ver = jqMatch[1];
		const [maj, min] = ver.split('.').map(Number);
		const vuln = maj < 3 || (maj === 3 && min < 5);
		findings.push({
			id: makeId('weaponization', 'jquery'),
			phase: 'weaponization',
			severity: vuln ? 'high' : 'low',
			title: vuln ? `Vulnerable jQuery Detected: ${ver}` : `jQuery Version Fingerprinted: ${ver}`,
			description: vuln
				? `jQuery ${ver} is vulnerable to XSS via HTML manipulation (CVE-2020-11022, CVE-2020-11023). Any user input passing through $() or .html() is exploitable.`
				: `jQuery ${ver} version is identifiable — keep dependencies updated to reduce attack surface.`,
			evidence: `jQuery ${ver} found in page source`,
			remediation: 'Upgrade to jQuery ≥ 3.6.0. Consider migrating to vanilla JS or a modern framework.',
			cwe: vuln ? 'CWE-79' : undefined,
			owasp: vuln ? 'A06:2021 – Vulnerable and Outdated Components' : undefined,
			references: vuln
				? [
						'https://nvd.nist.gov/vuln/detail/CVE-2020-11022',
						'https://nvd.nist.gov/vuln/detail/CVE-2020-11023'
					]
				: []
		});
	}

	// AngularJS 1.x (EOL)
	const ngMatch = body.match(/angular[.\-/](\d+\.\d+[\d.]*)(\.min)?\.js/i);
	if (ngMatch && ngMatch[1].startsWith('1.')) {
		findings.push({
			id: makeId('weaponization', 'angularjs-eol'),
			phase: 'weaponization',
			severity: 'high',
			title: `AngularJS 1.x Detected – End-of-Life (${ngMatch[1]})`,
			description:
				'AngularJS 1.x reached EOL December 2021. No security patches. Known CSTI (client-side template injection) vulnerabilities allow arbitrary JS execution.',
			evidence: `AngularJS ${ngMatch[1]} loaded`,
			remediation: 'Migrate to Angular (modern) or React/Svelte. No further AngularJS security fixes will be issued.',
			cwe: 'CWE-1104',
			owasp: 'A06:2021 – Vulnerable and Outdated Components'
		});
	}

	// File upload surface
	const forms = body.match(/<form[\s\S]*?<\/form>/gi) ?? [];
	if (forms.some((f) => f.includes('type="file"') || f.includes("type='file'"))) {
		findings.push({
			id: makeId('weaponization', 'file-upload'),
			phase: 'weaponization',
			severity: 'medium',
			title: 'File Upload Endpoint Detected',
			description:
				'File upload forms are a common vector for webshell uploads if MIME type, extension, and content validation are absent.',
			evidence: 'file-type input field found in form',
			remediation:
				'Enforce: extension whitelist, MIME sniffing validation, AV scanning, store outside web root, randomise filenames, serve with Content-Disposition: attachment',
			cwe: 'CWE-434',
			owasp: 'A04:2021 – Insecure Design'
		});
	}

	// Dangerous JS patterns
	const dangerousPatterns: { re: RegExp; title: string; cwe: string }[] = [
		{ re: /\beval\s*\(/, title: 'eval() Usage (Code Injection Risk)', cwe: 'CWE-95' },
		{ re: /document\.write\s*\(/, title: 'document.write() (DOM XSS Risk)', cwe: 'CWE-79' },
		{ re: /\.innerHTML\s*=/, title: 'innerHTML Assignment (DOM XSS Risk)', cwe: 'CWE-79' },
		{ re: /\.outerHTML\s*=/, title: 'outerHTML Assignment (DOM XSS Risk)', cwe: 'CWE-79' }
	];
	for (const p of dangerousPatterns) {
		if (p.re.test(body)) {
			findings.push({
				id: makeId('weaponization', p.cwe.toLowerCase()),
				phase: 'weaponization',
				severity: 'medium',
				title: `Dangerous Pattern: ${p.title}`,
				description:
					'If user-controlled data reaches this code path, arbitrary JavaScript execution (XSS) is possible.',
				evidence: `Pattern matched: ${p.re.source}`,
				remediation:
					'Prefer textContent over innerHTML. Replace eval() with JSON.parse(). Use DOMPurify for user-supplied HTML.',
				cwe: p.cwe,
				owasp: 'A03:2021 – Injection'
			});
		}
	}

	// Exposed secrets in source
	const secretPatterns: { re: RegExp; name: string }[] = [
		{ re: /sk-[A-Za-z0-9]{32,}/g, name: 'OpenAI API Key' },
		{ re: /AIza[0-9A-Za-z\-_]{35}/g, name: 'Google API Key' },
		{ re: /AKIA[0-9A-Z]{16}/g, name: 'AWS Access Key ID' },
		{ re: /github_pat_[A-Za-z0-9_]{82}/g, name: 'GitHub PAT' },
		{ re: /Bearer\s+[A-Za-z0-9\-._~+/]{30,}/g, name: 'Bearer Token in Source' }
	];
	for (const sp of secretPatterns) {
		const matches = body.match(sp.re);
		if (matches?.length) {
			findings.push({
				id: makeId('weaponization', `exposed-${sp.name.replace(/\s/g, '-').toLowerCase()}`),
				phase: 'weaponization',
				severity: 'critical',
				title: `Exposed Credential in Page Source: ${sp.name}`,
				description: `A ${sp.name} appears to be hardcoded in the page source, granting immediate unauthorised access to the associated service.`,
				evidence: `${sp.name} pattern matched (value redacted)`,
				remediation:
					'Revoke and rotate immediately. Never include secrets in client-side code. Use server-side proxies and environment variables.',
				cwe: 'CWE-312',
				owasp: 'A07:2021 – Identification and Authentication Failures',
				cvss: 9.8
			});
		}
	}

	return findings;
}

// ─── Phase 3 – Delivery ──────────────────────────────────────────────────────

async function runDelivery(url: URL, response: Response, body: string): Promise<Finding[]> {
	const findings: Finding[] = [];

	// External redirect
	if (response.url && response.url !== url.href) {
		const finalHost = new URL(response.url).hostname;
		if (finalHost !== url.hostname) {
			findings.push({
				id: makeId('delivery', 'external-redirect'),
				phase: 'delivery',
				severity: 'medium',
				title: 'Open Redirect to External Domain',
				description:
					'The target redirects to a different domain without validation. Attackers can craft redirect links for phishing (e.g., victim.com/redirect?url=evil.com).',
				evidence: `Original: ${url.href}\nRedirected to: ${response.url}`,
				remediation:
					'Whitelist permitted redirect destinations. Use relative URLs. Warn users before redirecting off-domain.',
				cwe: 'CWE-601',
				owasp: 'A01:2021 – Broken Access Control'
			});
		}
	}

	// Mixed content
	if (url.protocol === 'https:') {
		const httpSrcs = (body.match(/src=["'](http:\/\/[^"']+)["']/gi) ?? []).filter(
			(s) => !s.includes('javascript:')
		);
		const httpHrefs = (body.match(/href=["'](http:\/\/[^"']+)["']/gi) ?? []).filter(
			(h) => !h.includes('javascript:')
		);
		const mixed = [...httpSrcs, ...httpHrefs];
		if (mixed.length > 0) {
			findings.push({
				id: makeId('delivery', 'mixed-content'),
				phase: 'delivery',
				severity: 'medium',
				title: `Mixed Content: ${mixed.length} HTTP Resource(s) on HTTPS Page`,
				description:
					'HTTP resources on an HTTPS page can be intercepted and replaced by a network attacker (MitM).',
				evidence: mixed.slice(0, 3).join('\n'),
				remediation:
					'Upgrade all resource URLs to HTTPS or use protocol-relative URLs (//example.com/...).',
				cwe: 'CWE-311',
				owasp: 'A02:2021 – Cryptographic Failures'
			});
		}
	}

	// CSRF – forms without tokens
	const allForms = body.match(/<form[\s\S]*?<\/form>/gi) ?? [];
	const postFormWithoutCSRF = allForms.find((f) => {
		const method = (f.match(/method=["']([^"']+)["']/i)?.[1] ?? 'GET').toUpperCase();
		const hasToken = /csrf|_token|__requestverificationtoken|authenticity_token/i.test(f);
		return (method === 'POST' || !f.toLowerCase().includes('method')) && !hasToken;
	});
	if (postFormWithoutCSRF) {
		findings.push({
			id: makeId('delivery', 'csrf'),
			phase: 'delivery',
			severity: 'high',
			title: 'CSRF Token Missing on POST Form',
			description:
				'A POST form lacks visible CSRF protection. Attackers can trick authenticated users into submitting requests they did not intend.',
			evidence: postFormWithoutCSRF.substring(0, 250) + '…',
			remediation:
				'Use synchroniser token pattern or Double Submit Cookie. Also set SameSite=Strict on session cookies.',
			cwe: 'CWE-352',
			owasp: 'A01:2021 – Broken Access Control',
			cvss: 8.8
		});
	}

	// External scripts without SRI
	const externalScripts = (body.match(/<script[^>]+src=["'][^"']+["'][^>]*>/gi) ?? []).filter(
		(s) => /src=["'](https?:\/\/)[^"']+["']/i.test(s) && !s.includes(url.hostname)
	);
	const lacksSRI = externalScripts.filter((s) => !s.includes('integrity='));
	if (lacksSRI.length > 0) {
		const srcs = lacksSRI
			.map((s) => s.match(/src=["']([^"']+)["']/i)?.[1])
			.filter(Boolean)
			.slice(0, 3);
		findings.push({
			id: makeId('delivery', 'external-scripts-no-sri'),
			phase: 'delivery',
			severity: 'medium',
			title: `External Scripts Without SRI Hashes (${lacksSRI.length})`,
			description:
				'Scripts loaded from third-party CDNs without Subresource Integrity (SRI) could be tampered with if the CDN is compromised.',
			evidence: srcs.join('\n'),
			remediation:
				'Add integrity="sha384-…" and crossorigin="anonymous" to each external script tag. Generate hashes at https://www.srihash.org/',
			cwe: 'CWE-353',
			owasp: 'A08:2021 – Software and Data Integrity Failures'
		});
	}

	// Phishing indicator – homograph / look-alike domains (info only)
	const punycodeMatch = url.hostname.match(/xn--/);
	if (punycodeMatch) {
		findings.push({
			id: makeId('delivery', 'punycode-domain'),
			phase: 'delivery',
			severity: 'high',
			title: 'Punycode (IDN Homograph) Domain Detected',
			description:
				'Punycode domains (xn--) can visually mimic legitimate domains and are used in homograph phishing attacks.',
			evidence: `Hostname: ${url.hostname}`,
			remediation:
				'Verify this is the genuine intended domain. Register similar-looking Unicode variants defensively.',
			cwe: 'CWE-1021',
			owasp: 'A07:2021 – Identification and Authentication Failures'
		});
	}

	return findings;
}

// ─── Phase 4 – Exploitation ──────────────────────────────────────────────────

async function runExploitation(url: URL, response: Response): Promise<Finding[]> {
	const findings: Finding[] = [];
	const h = response.headers;

	// No HTTPS at all
	if (url.protocol === 'http:') {
		findings.push({
			id: makeId('exploitation', 'no-https'),
			phase: 'exploitation',
			severity: 'critical',
			title: 'Plaintext HTTP – No Transport Encryption',
			description:
				'All traffic including credentials and session cookies is transmitted in cleartext, interceptable by any on-path attacker.',
			evidence: `Protocol: ${url.protocol}`,
			remediation:
				"Obtain a certificate (Let's Encrypt is free) and enforce HTTPS with a 301 redirect from HTTP. Set HSTS.",
			cwe: 'CWE-319',
			owasp: 'A02:2021 – Cryptographic Failures',
			cvss: 9.1
		});
	}

	// Security headers
	type SecurityHeaderCheck = {
		header: string;
		name: string;
		severity: 'critical' | 'high' | 'medium' | 'low' | 'info';
		description: string;
		remediation: string;
		cwe: string;
		owasp?: string;
	};

	const headerChecks: SecurityHeaderCheck[] = [
		{
			header: 'content-security-policy',
			name: 'Content-Security-Policy (CSP)',
			severity: 'high',
			description:
				'Without CSP, injected scripts execute freely. XSS impact is maximised with no CSP.',
			remediation:
				"Add: Content-Security-Policy: default-src 'self'; script-src 'self'; object-src 'none'; base-uri 'self'",
			cwe: 'CWE-79',
			owasp: 'A03:2021 – Injection'
		},
		{
			header: 'strict-transport-security',
			name: 'HTTP Strict Transport Security (HSTS)',
			severity: 'high',
			description:
				'Without HSTS, protocol downgrade attacks and SSL stripping can expose encrypted sessions.',
			remediation:
				'Add: Strict-Transport-Security: max-age=31536000; includeSubDomains; preload',
			cwe: 'CWE-523',
			owasp: 'A02:2021 – Cryptographic Failures'
		},
		{
			header: 'x-frame-options',
			name: 'X-Frame-Options',
			severity: 'medium',
			description:
				'Without X-Frame-Options, the page can be embedded in an iframe for clickjacking attacks.',
			remediation:
				"Add: X-Frame-Options: DENY  (or use CSP: frame-ancestors 'none' which supersedes this header)",
			cwe: 'CWE-1021',
			owasp: 'A05:2021 – Security Misconfiguration'
		},
		{
			header: 'x-content-type-options',
			name: 'X-Content-Type-Options',
			severity: 'medium',
			description:
				'Without this header, browsers may MIME-sniff responses, converting non-executable content into executable scripts.',
			remediation: 'Add: X-Content-Type-Options: nosniff',
			cwe: 'CWE-116'
		},
		{
			header: 'referrer-policy',
			name: 'Referrer-Policy',
			severity: 'low',
			description:
				'Without Referrer-Policy, full URLs (including sensitive query parameters) are leaked to third parties.',
			remediation: 'Add: Referrer-Policy: strict-origin-when-cross-origin',
			cwe: 'CWE-200'
		},
		{
			header: 'permissions-policy',
			name: 'Permissions-Policy',
			severity: 'low',
			description:
				'Without Permissions-Policy, browser features like camera, microphone, and geolocation may be accessible to scripts.',
			remediation:
				'Add: Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()',
			cwe: 'CWE-16'
		}
	];

	for (const c of headerChecks) {
		const val = h.get(c.header);
		if (!val) {
			findings.push({
				id: makeId('exploitation', `missing-${c.header}`),
				phase: 'exploitation',
				severity: c.severity,
				title: `Missing Security Header: ${c.name}`,
				description: c.description,
				evidence: `${c.header}: [NOT SET]`,
				remediation: c.remediation,
				cwe: c.cwe,
				owasp: c.owasp
			});
		} else {
			// Inspect CSP quality
			if (c.header === 'content-security-policy') {
				if (val.includes("'unsafe-inline'")) {
					findings.push({
						id: makeId('exploitation', 'csp-unsafe-inline'),
						phase: 'exploitation',
						severity: 'high',
						title: "Weak CSP: 'unsafe-inline' Allows XSS",
						description:
							"'unsafe-inline' in CSP permits inline scripts and event handlers, effectively disabling XSS protection.",
						evidence: `Content-Security-Policy: ${val.substring(0, 250)}`,
						remediation:
							"Remove 'unsafe-inline'. Use CSP nonces: script-src 'nonce-{random-per-request}'",
						cwe: 'CWE-79',
						owasp: 'A03:2021 – Injection'
					});
				}
				if (val.includes("'unsafe-eval'")) {
					findings.push({
						id: makeId('exploitation', 'csp-unsafe-eval'),
						phase: 'exploitation',
						severity: 'medium',
						title: "Weak CSP: 'unsafe-eval' Permits Code Injection",
						description: "'unsafe-eval' allows eval() and similar, reducing CSP XSS protection.",
						evidence: `Content-Security-Policy: ${val.substring(0, 250)}`,
						remediation: "Remove 'unsafe-eval'. Refactor code to eliminate eval() calls.",
						cwe: 'CWE-95',
						owasp: 'A03:2021 – Injection'
					});
				}
				if (val.includes(' * ') || val.startsWith('* ') || val.includes("default-src *")) {
					findings.push({
						id: makeId('exploitation', 'csp-wildcard'),
						phase: 'exploitation',
						severity: 'medium',
						title: 'Weak CSP: Wildcard (*) Source Directive',
						description: 'Wildcard sources allow loading resources from any domain, defeating XSS protection.',
						evidence: `Content-Security-Policy: ${val.substring(0, 250)}`,
						remediation: 'Replace wildcards with specific trusted domain origins.',
						cwe: 'CWE-183'
					});
				}
			}

			// HSTS quality checks
			if (c.header === 'strict-transport-security') {
				const maxAgeM = val.match(/max-age=(\d+)/);
				if (maxAgeM && parseInt(maxAgeM[1]) < 31536000) {
					findings.push({
						id: makeId('exploitation', 'hsts-short'),
						phase: 'exploitation',
						severity: 'low',
						title: `HSTS max-age Too Short: ${maxAgeM[1]}s`,
						description: `HSTS max-age is only ${Math.round(parseInt(maxAgeM[1]) / 86400)} days; the HSTS preload list requires ≥ 1 year.`,
						evidence: `Strict-Transport-Security: ${val}`,
						remediation: 'Set max-age=31536000; includeSubDomains; preload',
						cwe: 'CWE-523'
					});
				}
				if (!val.includes('includeSubDomains')) {
					findings.push({
						id: makeId('exploitation', 'hsts-no-subdomains'),
						phase: 'exploitation',
						severity: 'low',
						title: 'HSTS Missing includeSubDomains',
						description: 'Subdomains are not covered by HSTS and remain vulnerable to protocol downgrade.',
						evidence: `Strict-Transport-Security: ${val}`,
						remediation: 'Add includeSubDomains to the HSTS header.',
						cwe: 'CWE-523'
					});
				}
			}
		}
	}

	// CORS
	const corsOrigin = h.get('access-control-allow-origin');
	if (corsOrigin === '*') {
		findings.push({
			id: makeId('exploitation', 'cors-wildcard'),
			phase: 'exploitation',
			severity: 'medium',
			title: 'CORS Wildcard (*) Exposes API to Any Origin',
			description:
				'Cross-origin requests from any domain are accepted. If endpoints return sensitive data, any website can exfiltrate it from authenticated users.',
			evidence: 'Access-Control-Allow-Origin: *',
			remediation: 'Whitelist specific trusted origins. Never use * on authenticated endpoints.',
			cwe: 'CWE-942',
			owasp: 'A05:2021 – Security Misconfiguration'
		});
	}
	const corsCredentials = h.get('access-control-allow-credentials');
	if (corsOrigin && corsOrigin !== '*' && corsCredentials === 'true') {
		findings.push({
			id: makeId('exploitation', 'cors-credentials-reflect'),
			phase: 'exploitation',
			severity: 'info',
			title: 'CORS with Credentials – Verify Origin Validation',
			description:
				'Credentials-enabled CORS is present. Verify that the Origin is strictly validated from a server-side whitelist, not reflected blindly.',
			evidence: `Access-Control-Allow-Origin: ${corsOrigin}\nAccess-Control-Allow-Credentials: true`,
			remediation: 'Validate Origin against a hardcoded whitelist — never reflect request.headers.origin directly.',
			cwe: 'CWE-942'
		});
	}

	// Clickjacking (if X-Frame-Options is set, check CSP frame-ancestors)
	const xfo = h.get('x-frame-options');
	const csp = h.get('content-security-policy');
	const cspHasFrameAncestors = csp?.includes('frame-ancestors');
	if (!xfo && !cspHasFrameAncestors) {
		// Already reported as missing X-Frame-Options above; add clickjacking finding
		findings.push({
			id: makeId('exploitation', 'clickjacking'),
			phase: 'exploitation',
			severity: 'medium',
			title: 'Clickjacking Protection Absent',
			description:
				'Neither X-Frame-Options nor CSP frame-ancestors is set. Attackers can overlay a transparent iframe over a legitimate page to steal clicks.',
			evidence: 'X-Frame-Options: [NOT SET]\nCSP frame-ancestors: [NOT SET]',
			remediation:
				"Add X-Frame-Options: DENY or CSP frame-ancestors 'none' to block iframe embedding.",
			cwe: 'CWE-1021',
			owasp: 'A05:2021 – Security Misconfiguration'
		});
	}

	return findings;
}

// ─── Phase 5 – Installation ──────────────────────────────────────────────────

async function runInstallation(url: URL, response: Response, body: string): Promise<Finding[]> {
	const findings: Finding[] = [];
	const h = response.headers;

	// Cookies
	// Node.js fetch Headers doesn't have getSetCookie() prior to Node 20; handle both
	let cookies: string[] = [];
	const raw = h.get('set-cookie');
	if (raw) cookies = [raw];
	// Try to get all Set-Cookie values if runtime supports it
	try {
		const multi = (h as unknown as { getSetCookie: () => string[] }).getSetCookie?.();
		if (multi?.length) cookies = multi;
	} catch {
		// noop
	}

	const sessionNames = /^(session|sess|sid|auth|jwt|token|phpsessid|jsessionid|asp\.net_sessionid|connect\.sid)/i;
	const reportedIds = new Set<string>();

	for (const cookie of cookies) {
		const name = cookie.split('=')[0].trim();
		const lc = cookie.toLowerCase();
		const isSession = sessionNames.test(name);

		if (!lc.includes('httponly')) {
			const id = makeId('installation', `no-httponly-${name}`);
			if (!reportedIds.has(id)) {
				reportedIds.add(id);
				findings.push({
					id,
					phase: 'installation',
					severity: isSession ? 'high' : 'medium',
					title: `Cookie Missing HttpOnly Flag: ${name}`,
					description: `The ${name} cookie is readable via JavaScript. An XSS exploit can steal it, enabling session hijacking.`,
					evidence: `Set-Cookie: ${cookie.substring(0, 160)}`,
					remediation: 'Add HttpOnly to all cookies that do not need JS access.',
					cwe: 'CWE-1004',
					owasp: 'A05:2021 – Security Misconfiguration'
				});
			}
		}

		if (!lc.includes('secure') && url.protocol === 'https:') {
			const id = makeId('installation', `no-secure-${name}`);
			if (!reportedIds.has(id)) {
				reportedIds.add(id);
				findings.push({
					id,
					phase: 'installation',
					severity: isSession ? 'high' : 'medium',
					title: `Cookie Missing Secure Flag: ${name}`,
					description: `The ${name} cookie can be transmitted over unencrypted HTTP. On mixed networks this leaks the cookie.`,
					evidence: `Set-Cookie: ${cookie.substring(0, 160)}`,
					remediation: 'Set Secure flag on all cookies; enforce HTTPS-only.',
					cwe: 'CWE-614',
					owasp: 'A05:2021 – Security Misconfiguration'
				});
			}
		}

		if (!lc.includes('samesite')) {
			const id = makeId('installation', `no-samesite-${name}`);
			if (!reportedIds.has(id)) {
				reportedIds.add(id);
				findings.push({
					id,
					phase: 'installation',
					severity: 'low',
					title: `Cookie Missing SameSite Attribute: ${name}`,
					description: `Without SameSite, cookies are sent on cross-site requests, facilitating CSRF attacks.`,
					evidence: `Set-Cookie: ${cookie.substring(0, 160)}`,
					remediation: 'Add SameSite=Strict or SameSite=Lax.',
					cwe: 'CWE-352'
				});
			}
		}
	}

	// Service worker
	if (/serviceWorker|ServiceWorkerRegistration/.test(body)) {
		findings.push({
			id: makeId('installation', 'service-worker'),
			phase: 'installation',
			severity: 'info',
			title: 'Service Worker Registered',
			description:
				'Service workers persist across sessions and intercept all network requests. A compromised service worker is an effective persistent backdoor.',
			evidence: 'service worker registration code detected',
			remediation:
				'Audit the service worker script. Serve it from the same origin with appropriate headers. Implement a SW update mechanism.'
		});
	}

	// localStorage with tokens
	if (/localStorage\.(setItem|getItem)/.test(body)) {
		const hasTokenInStorage =
			/localStorage.*?(jwt|token|auth|bearer|secret)/i.test(body) ||
			/(jwt|token|auth).*?localStorage/i.test(body);
		findings.push({
			id: makeId('installation', hasTokenInStorage ? 'jwt-in-localstorage' : 'localstorage-usage'),
			phase: 'installation',
			severity: hasTokenInStorage ? 'high' : 'info',
			title: hasTokenInStorage
				? 'Authentication Token Stored in localStorage (XSS-Stealable)'
				: 'localStorage Usage Detected',
			description: hasTokenInStorage
				? 'Auth tokens in localStorage are accessible to any JS on the page. XSS = full account takeover.'
				: 'localStorage data persists indefinitely. Verify that no sensitive data (credentials, PII) is stored.',
			evidence: hasTokenInStorage
				? 'localStorage + token/jwt pattern co-located in source'
				: 'localStorage.setItem() calls found',
			remediation:
				'Store authentication tokens in HttpOnly, Secure, SameSite=Strict cookies instead of localStorage.',
			cwe: hasTokenInStorage ? 'CWE-312' : 'CWE-922',
			owasp: hasTokenInStorage ? 'A07:2021 – Identification and Authentication Failures' : undefined
		});
	}

	return findings;
}

// ─── Phase 6 – Command & Control ─────────────────────────────────────────────

async function runC2(url: URL, body: string): Promise<Finding[]> {
	const findings: Finding[] = [];

	// External script analysis
	const extScripts: string[] = [];
	const scriptRe = /<script[^>]+src=["']([^"']+)["'][^>]*>/gi;
	let m: RegExpExecArray | null;
	while ((m = scriptRe.exec(body)) !== null) {
		const src = m[1];
		if (/^https?:\/\//i.test(src) && !src.includes(url.hostname)) extScripts.push(src);
	}

	// Flag known suspicious CDNs / grey-market domains
	const greylist = ['cdn77.org', 'staticfile.org', 'bootcss.com', 'staticfiles.cn'];
	const flagged = extScripts.filter((s) => greylist.some((d) => s.includes(d)));
	if (flagged.length) {
		findings.push({
			id: makeId('c2', 'suspicious-script-sources'),
			phase: 'c2',
			severity: 'high',
			title: 'Scripts Loaded From Suspicious / Untrusted CDN',
			description:
				'These CDN domains have been associated with malicious activity or lack transparency. A compromised CDN delivers malicious code to all visitors.',
			evidence: flagged.join('\n'),
			remediation:
				'Self-host critical scripts or switch to reputable CDNs (cdnjs, jsDelivr, unpkg). Add SRI hashes.',
			cwe: 'CWE-829',
			owasp: 'A08:2021 – Software and Data Integrity Failures'
		});
	}

	// WebSocket
	const wsMatch = body.match(/new\s+WebSocket\s*\(\s*['"]([^'"]+)['"]/);
	if (wsMatch) {
		const wsUrl = wsMatch[1];
		const insecure = wsUrl.startsWith('ws://');
		findings.push({
			id: makeId('c2', 'websocket'),
			phase: 'c2',
			severity: insecure ? 'medium' : 'info',
			title: insecure
				? 'Unencrypted WebSocket Connection (ws://)'
				: 'WebSocket Connection Detected (wss://)',
			description: insecure
				? 'Plain WebSocket (ws://) data is transmitted unencrypted. A C2 channel over ws:// is trivially interceptable.'
				: 'WebSocket present. Verify the endpoint is authenticated and rate-limited.',
			evidence: `WebSocket URL: ${wsUrl}`,
			remediation: 'Use WSS (encrypted). Authenticate connections with tokens. Validate Origin header server-side.',
			cwe: insecure ? 'CWE-319' : 'CWE-300'
		});
	}

	// postMessage without origin check
	if (/addEventListener\s*\(\s*['"]message['"]/.test(body)) {
		const hasOriginCheck = /event\.origin|message\.origin/.test(body);
		if (!hasOriginCheck) {
			findings.push({
				id: makeId('c2', 'postmessage-no-origin'),
				phase: 'c2',
				severity: 'high',
				title: 'postMessage Listener Without Origin Validation',
				description:
					'Message event listeners without origin checks accept messages from any domain. Malicious pages can send crafted messages to exploit the handler.',
				evidence: 'addEventListener("message") found; no event.origin check detected',
				remediation:
					'Validate event.origin against an allowlist: if (event.origin !== "https://trusted.com") return;',
				cwe: 'CWE-346',
				owasp: 'A01:2021 – Broken Access Control'
			});
		}
	}

	// Fetch / XHR to external domains
	const externalFetches = [
		...(body.match(/fetch\s*\(\s*['"]https?:\/\/(?!${url.hostname.replace('.', '\\.')})[^'"]+['"]/gi) ?? []),
		...(body.match(/\.open\s*\(\s*['"][A-Z]+['"]\s*,\s*['"]https?:\/\/[^'"]+['"]/gi) ?? [])
	].filter((f) => !f.includes(url.hostname));

	if (externalFetches.length > 0) {
		findings.push({
			id: makeId('c2', 'external-api-calls'),
			phase: 'c2',
			severity: 'info',
			title: `External API / Fetch Calls Detected (${externalFetches.length})`,
			description: 'Page makes AJAX calls to external domains. Document all third-party services for supply-chain risk assessment.',
			evidence: externalFetches.slice(0, 3).join('\n'),
			remediation: 'Audit third-party APIs. Ensure they use HTTPS, are authenticated, and have documented SLAs.'
		});
	}

	return findings;
}

// ─── Phase 7 – Actions on Objectives ─────────────────────────────────────────

async function runActions(url: URL): Promise<Finding[]> {
	const findings: Finding[] = [];
	const base = url.origin;

	// Sensitive file probes
	const probes = [
		{ path: '/.env', label: '.env Secrets File', sev: 'critical' as const },
		{ path: '/.env.local', label: '.env.local', sev: 'critical' as const },
		{ path: '/.env.production', label: '.env.production', sev: 'critical' as const },
		{ path: '/.git/HEAD', label: 'Exposed Git Repository', sev: 'critical' as const },
		{ path: '/.git/config', label: 'Git Config File', sev: 'high' as const },
		{ path: '/wp-config.php', label: 'WordPress Config (DB credentials)', sev: 'critical' as const },
		{ path: '/config.php', label: 'PHP Config File', sev: 'high' as const },
		{ path: '/database.yml', label: 'Database Config (Rails)', sev: 'critical' as const },
		{ path: '/config/database.yml', label: 'Database Config', sev: 'critical' as const },
		{ path: '/phpinfo.php', label: 'phpinfo() Page', sev: 'high' as const },
		{ path: '/.htpasswd', label: 'HTTP Basic Auth Password File', sev: 'critical' as const },
		{ path: '/backup.sql', label: 'Database Backup', sev: 'critical' as const },
		{ path: '/dump.sql', label: 'Database Dump', sev: 'critical' as const },
		{ path: '/server-status', label: 'Apache mod_status', sev: 'medium' as const },
		{ path: '/actuator/env', label: 'Spring Boot Actuator /env', sev: 'critical' as const },
		{ path: '/actuator/health', label: 'Spring Boot Actuator /health', sev: 'low' as const },
		{ path: '/swagger.json', label: 'Swagger API Spec', sev: 'medium' as const },
		{ path: '/openapi.json', label: 'OpenAPI Spec', sev: 'medium' as const },
		{ path: '/graphql', label: 'GraphQL Endpoint (introspection check)', sev: 'medium' as const },
		{ path: '/.DS_Store', label: 'macOS .DS_Store', sev: 'low' as const },
		{ path: '/package.json', label: 'Node.js package.json', sev: 'medium' as const },
		{ path: '/crossdomain.xml', label: 'Flash crossdomain.xml', sev: 'low' as const },
		{ path: '/clientaccesspolicy.xml', label: 'Silverlight client access policy', sev: 'low' as const }
	];

	// Get a "fingerprint" of a 404 page to avoid false positives
	let notFoundFingerprint = '';
	try {
		const r404 = await fetch(`${base}/__oz_scanner_not_found_${Date.now()}__`, {
			redirect: 'manual',
			headers: { 'User-Agent': 'Mozilla/5.0 (compatible; BugBountyScanner/1.0)' }
		});
		if (r404.status === 200) {
			// Soft 404 – use content length to differentiate real files
			notFoundFingerprint = (await r404.text().catch(() => '')).substring(0, 100);
		}
	} catch {
		// noop
	}

	// Batch probe in groups of 5
	const batchSize = 5;
	for (let i = 0; i < probes.length; i += batchSize) {
		const batch = probes.slice(i, i + batchSize);
		const results = await Promise.allSettled(
			batch.map(async (probe) => {
				const res = await fetch(`${base}${probe.path}`, {
					redirect: 'manual',
					headers: { 'User-Agent': 'Mozilla/5.0 (compatible; BugBountyScanner/1.0)' }
				});
				if (res.status !== 200) return { probe, found: false };
				const text = await res.text().catch(() => '');
				// Exclude soft-404s by comparing against fingerprint
				if (notFoundFingerprint && text.substring(0, 100) === notFoundFingerprint) {
					return { probe, found: false };
				}
				// Exclude empty or obvious "not found" responses
				if (!text || /404|not found|page not found/i.test(text.substring(0, 200))) {
					return { probe, found: false };
				}
				return { probe, found: true, preview: text.substring(0, 120) };
			})
		);

		for (const r of results) {
			if (r.status === 'fulfilled' && r.value.found) {
				const { probe, preview } = r.value;
				findings.push({
					id: makeId('actions', `exposed-${probe.path.replace(/[/.]/g, '-')}`),
					phase: 'actions',
					severity: probe.sev,
					title: `Sensitive File Exposed: ${probe.label}`,
					description: `The file at ${probe.path} is publicly accessible. This can expose credentials, source code, infrastructure details, or database content to any visitor.`,
					evidence: `HTTP 200 at ${base}${probe.path}\nPreview: ${preview ?? '(no preview)'}`,
					remediation: `Immediately block access to ${probe.path}. Remove from web root or enforce authentication + IP restriction.`,
					cwe: 'CWE-538',
					owasp: 'A05:2021 – Security Misconfiguration',
					cvss: probe.sev === 'critical' ? 9.8 : probe.sev === 'high' ? 8.0 : 5.0
				});
			}
		}
	}

	// robots.txt disclosure
	try {
		const robotsRes = await fetch(`${base}/robots.txt`, {
			headers: { 'User-Agent': 'Mozilla/5.0 (compatible; BugBountyScanner/1.0)' }
		});
		if (robotsRes.ok) {
			const text = await robotsRes.text();
			const disallows = text.match(/^Disallow:\s*.+/gim) ?? [];
			if (disallows.length > 0) {
				findings.push({
					id: makeId('actions', 'robots-txt-disclosure'),
					phase: 'actions',
					severity: 'info',
					title: `robots.txt Reveals ${disallows.length} Hidden Path(s)`,
					description:
						'robots.txt is public and discloses paths the owner attempts to hide — often admin panels, staging areas, or API endpoints.',
					evidence: disallows.slice(0, 10).join('\n'),
					remediation:
						'Do not rely on robots.txt for security. Protect sensitive paths with authentication. Review entries for accidental disclosure.',
					cwe: 'CWE-200'
				});

				// Check if any Disallow paths return 200
				const interestingPaths = disallows
					.map((d) => d.replace(/^Disallow:\s*/i, '').trim())
					.filter((p) => p && p !== '/' && !p.includes('*') && !p.includes('?'))
					.slice(0, 5);

				for (const p of interestingPaths) {
					try {
						const r = await fetch(`${base}${p}`, {
							redirect: 'manual',
							headers: { 'User-Agent': 'Mozilla/5.0 (compatible; BugBountyScanner/1.0)' }
						});
						if (r.status === 200) {
							const t = await r.text().catch(() => '');
							if (t && !notFoundFingerprint.includes(t.substring(0, 50))) {
								findings.push({
									id: makeId('actions', `robots-path-${p.replace(/\//g, '-')}`),
									phase: 'actions',
									severity: 'medium',
									title: `Robots.txt Disallowed Path Accessible: ${p}`,
									description: `The path ${p} is listed as Disallow in robots.txt but returns HTTP 200, indicating it is publicly accessible.`,
									evidence: `GET ${base}${p} → HTTP 200\nPreview: ${t.substring(0, 100)}`,
									remediation:
										'Apply authentication or access controls to this path; do not rely on obscurity.',
									cwe: 'CWE-284',
									owasp: 'A01:2021 – Broken Access Control'
								});
							}
						}
					} catch {
						// noop
					}
				}
			}
		}
	} catch {
		// noop
	}

	return findings;
}

// ─── Risk Scoring ────────────────────────────────────────────────────────────

function calcRiskScore(findings: Finding[]): number {
	const weights = { critical: 10, high: 7, medium: 4, low: 1, info: 0 };
	const raw = findings.reduce((acc, f) => acc + (weights[f.severity] ?? 0), 0);
	return Math.min(100, Math.round(raw));
}

function riskLevel(score: number): ScanReport['riskLevel'] {
	if (score >= 60) return 'critical';
	if (score >= 35) return 'high';
	if (score >= 15) return 'medium';
	if (score >= 5) return 'low';
	return 'minimal';
}

// ─── Main handler ─────────────────────────────────────────────────────────────

export const POST: RequestHandler = async ({ request }) => {
	const body = await request.json().catch(() => ({}));
	const target: string = body?.target ?? '';

	if (!target) {
		throw error(400, 'target field is required');
	}

	let url: URL;
	try {
		url = normaliseUrl(target);
	} catch (e) {
		throw error(400, (e as Error).message);
	}

	const startedAt = new Date().toISOString();
	const t0 = Date.now();

	// ── Initial request ──────────────────────────────────────────────────────
	let mainResponse: Response;
	let mainBody = '';

	try {
		mainResponse = await fetchTarget(url.href);
		mainBody = await mainResponse.text().catch(() => '');
	} catch (e) {
		throw error(502, `Could not reach target: ${(e as Error).message}`);
	}

	const serverInfo: ServerInfo = {
		server: mainResponse.headers.get('server') ?? undefined,
		poweredBy: mainResponse.headers.get('x-powered-by') ?? undefined,
		statusCode: mainResponse.status,
		https: url.protocol === 'https:',
		technologies: []
	};

	// Detect technologies
	if (mainBody.includes('wp-content/')) serverInfo.technologies.push('WordPress');
	if (mainBody.includes('/sites/default/')) serverInfo.technologies.push('Drupal');
	const pBy = serverInfo.poweredBy ?? '';
	if (/express/i.test(pBy)) serverInfo.technologies.push('Express.js');
	if (/php/i.test(pBy || (serverInfo.server ?? ''))) serverInfo.technologies.push('PHP');
	if (/next\.js/i.test(mainBody)) serverInfo.technologies.push('Next.js');
	if (/nuxt/i.test(mainBody)) serverInfo.technologies.push('Nuxt.js');
	if (/laravel/i.test(mainBody)) serverInfo.technologies.push('Laravel');

	// ── Run all phases ───────────────────────────────────────────────────────

	type PhaseRunner = () => Promise<Finding[]>;
	type PhaseConfig = {
		phase: KillChainPhase;
		label: string;
		icon: string;
		runner: PhaseRunner;
	};

	const phaseConfigs: PhaseConfig[] = [
		{
			phase: 'recon',
			label: 'Reconnaissance',
			icon: '🔍',
			runner: () => runRecon(url, mainResponse, mainBody)
		},
		{
			phase: 'weaponization',
			label: 'Weaponization',
			icon: '⚔️',
			runner: () => runWeaponization(url, mainBody)
		},
		{
			phase: 'delivery',
			label: 'Delivery',
			icon: '📡',
			runner: () => runDelivery(url, mainResponse, mainBody)
		},
		{
			phase: 'exploitation',
			label: 'Exploitation',
			icon: '💥',
			runner: () => runExploitation(url, mainResponse)
		},
		{
			phase: 'installation',
			label: 'Installation',
			icon: '⚙️',
			runner: () => runInstallation(url, mainResponse, mainBody)
		},
		{
			phase: 'c2',
			label: 'Command & Control',
			icon: '🎮',
			runner: () => runC2(url, mainBody)
		},
		{
			phase: 'actions',
			label: 'Actions on Objectives',
			icon: '🎯',
			runner: () => runActions(url)
		}
	];

	const phases: PhaseResult[] = [];
	const allFindings: Finding[] = [];

	for (const cfg of phaseConfigs) {
		const t1 = Date.now();
		try {
			const phaseFindings = await cfg.runner();
			phases.push({
				phase: cfg.phase,
				label: cfg.label,
				icon: cfg.icon,
				status: 'complete',
				durationMs: Date.now() - t1,
				findings: phaseFindings
			});
			allFindings.push(...phaseFindings);
		} catch (e) {
			phases.push({
				phase: cfg.phase,
				label: cfg.label,
				icon: cfg.icon,
				status: 'error',
				durationMs: Date.now() - t1,
				findings: [],
				error: (e as Error).message
			});
		}
	}

	// ── Build report ─────────────────────────────────────────────────────────

	const summary = {
		critical: allFindings.filter((f) => f.severity === 'critical').length,
		high: allFindings.filter((f) => f.severity === 'high').length,
		medium: allFindings.filter((f) => f.severity === 'medium').length,
		low: allFindings.filter((f) => f.severity === 'low').length,
		info: allFindings.filter((f) => f.severity === 'info').length,
		total: allFindings.length
	};

	const score = calcRiskScore(allFindings);

	const report: ScanReport = {
		target,
		resolvedUrl: mainResponse.url,
		domain: url.hostname,
		startedAt,
		completedAt: new Date().toISOString(),
		durationMs: Date.now() - t0,
		riskScore: score,
		riskLevel: riskLevel(score),
		summary,
		phases,
		findings: allFindings,
		serverInfo
	};

	return json(report, {
		headers: {
			'Cache-Control': 'no-store'
		}
	});
};
