<script lang="ts">
  import type { ScanReport, Finding, KillChainPhase, Severity } from '$lib/types/scanner';

  // ─── State ─────────────────────────────────────────────────────────────────

  let target = $state('');
  let scanning = $state(false);
  let report = $state<ScanReport | null>(null);
  let errorMsg = $state<string | null>(null);
  let activePhase = $state<KillChainPhase | 'all'>('all');
  let expandedFindings = $state(new Set<string>());
  let filterSeverity = $state<Severity | 'all'>('all');

  // ─── Constants ─────────────────────────────────────────────────────────────

  const KILL_CHAIN = [
    { id: 'recon', label: 'Recon', fullLabel: 'Reconnaissance', icon: '🔍' },
    { id: 'weaponization', label: 'Weapon.', fullLabel: 'Weaponization', icon: '⚔️' },
    { id: 'delivery', label: 'Delivery', fullLabel: 'Delivery', icon: '📡' },
    { id: 'exploitation', label: 'Exploit.', fullLabel: 'Exploitation', icon: '💥' },
    { id: 'installation', label: 'Install.', fullLabel: 'Installation', icon: '⚙️' },
    { id: 'c2', label: 'C2', fullLabel: 'Command & Control', icon: '🎮' },
    { id: 'actions', label: 'Actions', fullLabel: 'Actions on Objectives', icon: '🎯' },
  ] as const;

  const SEV_CONFIG: Record<Severity, { label: string; bg: string; border: string; text: string; badge: string }> = {
    critical: { label: 'Critical', bg: 'bg-red-950/60', border: 'border-red-500/60', text: 'text-red-300', badge: 'bg-red-600 text-white' },
    high:     { label: 'High',     bg: 'bg-orange-950/60', border: 'border-orange-500/60', text: 'text-orange-300', badge: 'bg-orange-600 text-white' },
    medium:   { label: 'Medium',   bg: 'bg-yellow-950/60', border: 'border-yellow-500/60', text: 'text-yellow-300', badge: 'bg-yellow-600 text-black' },
    low:      { label: 'Low',      bg: 'bg-blue-950/60', border: 'border-blue-600/60', text: 'text-blue-300', badge: 'bg-blue-600 text-white' },
    info:     { label: 'Info',     bg: 'bg-slate-800/60', border: 'border-slate-600/60', text: 'text-slate-400', badge: 'bg-slate-600 text-white' },
  };

  const RISK_LEVEL_CONFIG = {
    critical: { label: 'CRITICAL RISK', color: 'text-red-400', ring: 'ring-red-500', bg: 'bg-red-950/30' },
    high:     { label: 'HIGH RISK',     color: 'text-orange-400', ring: 'ring-orange-500', bg: 'bg-orange-950/30' },
    medium:   { label: 'MEDIUM RISK',   color: 'text-yellow-400', ring: 'ring-yellow-500', bg: 'bg-yellow-950/30' },
    low:      { label: 'LOW RISK',      color: 'text-blue-400', ring: 'ring-blue-500', bg: 'bg-blue-950/30' },
    minimal:  { label: 'MINIMAL RISK',  color: 'text-green-400', ring: 'ring-green-500', bg: 'bg-green-950/30' },
  };

  const EXAMPLE_TARGETS = [
    'example.com',
    'httpbin.org',
    'neverssl.com',
    'testphp.vulnweb.com',
  ];

  // ─── Derived ───────────────────────────────────────────────────────────────

  function filteredFindings(): Finding[] {
    if (!report) return [];
    let findings = activePhase === 'all' ? report.findings : report.findings.filter((f) => f.phase === activePhase);
    if (filterSeverity !== 'all') findings = findings.filter((f) => f.severity === filterSeverity);
    // Sort: critical → high → medium → low → info
    const order: Severity[] = ['critical', 'high', 'medium', 'low', 'info'];
    return [...findings].sort((a, b) => order.indexOf(a.severity) - order.indexOf(b.severity));
  }

  function phaseFindingCount(phase: KillChainPhase): number {
    return report?.findings.filter((f) => f.phase === phase).length ?? 0;
  }

  function phaseHighestSeverity(phase: KillChainPhase): Severity | null {
    const order: Severity[] = ['critical', 'high', 'medium', 'low', 'info'];
    const phaseFindings = report?.findings.filter((f) => f.phase === phase) ?? [];
    if (!phaseFindings.length) return null;
    return order.find((s) => phaseFindings.some((f) => f.severity === s)) ?? 'info';
  }

  // ─── Actions ───────────────────────────────────────────────────────────────

  async function runScan() {
    if (!target.trim()) return;
    scanning = true;
    report = null;
    errorMsg = null;
    activePhase = 'all';
    expandedFindings = new Set();

    try {
      const res = await fetch('/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ target: target.trim() }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.message ?? `HTTP ${res.status}`);
      }

      report = await res.json();
    } catch (e) {
      errorMsg = (e as Error).message;
    } finally {
      scanning = false;
    }
  }

  function toggleFinding(id: string) {
    const next = new Set(expandedFindings);
    next.has(id) ? next.delete(id) : next.add(id);
    expandedFindings = next;
  }

  function reset() {
    report = null;
    errorMsg = null;
    target = '';
    scanning = false;
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Enter') runScan();
  }

  function formatDuration(ms: number): string {
    if (ms < 1000) return `${ms}ms`;
    return `${(ms / 1000).toFixed(1)}s`;
  }
</script>

<svelte:head>
  <title>Kill Chain Vulnerability Scanner | Chudi Nnorukam</title>
  <meta name="description" content="Bug bounty vulnerability scanner covering all 7 Cyber Kill Chain phases: Reconnaissance, Weaponization, Delivery, Exploitation, Installation, C2, and Actions on Objectives." />
</svelte:head>

<!-- ── Page wrapper ─────────────────────────────────────────────────────────── -->
<div class="min-h-screen bg-slate-950 text-slate-100">

  <!-- Header -->
  <div class="border-b border-slate-800 bg-slate-950/80 backdrop-blur sticky top-0 z-30">
    <div class="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
      <div class="flex items-center gap-3">
        <a href="/demos" class="text-slate-500 hover:text-cyan-400 transition-colors text-sm">← Demos</a>
        <span class="text-slate-700">|</span>
        <span class="font-mono text-xs text-cyan-400 uppercase tracking-wider">Kill Chain Scanner</span>
      </div>
      {#if report}
        <button onclick={reset} class="text-xs text-slate-500 hover:text-red-400 transition-colors font-mono border border-slate-700 hover:border-red-500/50 px-3 py-1 rounded">
          [NEW SCAN]
        </button>
      {/if}
    </div>
  </div>

  <div class="max-w-7xl mx-auto px-4 py-8">

    <!-- Hero -->
    {#if !report && !scanning}
      <div class="text-center mb-10">
        <div class="inline-block mb-3">
          <span class="text-xs font-mono text-cyan-400 uppercase tracking-[0.3em] border border-cyan-900 px-3 py-1 rounded bg-cyan-950/20">
            Bug Bounty Tool
          </span>
        </div>
        <h1 class="text-3xl md:text-5xl font-black bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent mb-4">
          Kill Chain Vulnerability Scanner
        </h1>
        <p class="text-slate-400 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
          Passive security assessment across all 7 phases of the Lockheed Martin Cyber Kill Chain.
          Analyses headers, DNS, CSP, CORS, cookies, sensitive file exposure, and more.
        </p>
        <p class="mt-3 text-xs text-amber-500/70 font-mono">
          ⚠ For authorised testing only. Only scan targets you own or have explicit permission to test.
        </p>
      </div>
    {/if}

    <!-- Kill chain flow diagram -->
    <div class="mb-6 overflow-x-auto">
      <div class="flex items-center gap-0 min-w-max mx-auto w-fit">
        {#each KILL_CHAIN as phase, i}
          {@const count = phaseFindingCount(phase.id as KillChainPhase)}
          {@const sev = phaseHighestSeverity(phase.id as KillChainPhase)}
          {@const isActive = activePhase === phase.id}
          <button
            onclick={() => { if (report) activePhase = activePhase === (phase.id as KillChainPhase) ? 'all' : (phase.id as KillChainPhase); }}
            disabled={!report}
            class="relative group flex flex-col items-center gap-1 px-3 py-2 rounded transition-all
              {isActive ? 'bg-cyan-950/40 border border-cyan-500/50' : 'border border-transparent hover:border-slate-700'}
              {report ? 'cursor-pointer' : 'cursor-default'}
            "
          >
            <span class="text-xl">{phase.icon}</span>
            <span class="text-[10px] font-mono uppercase tracking-wide
              {isActive ? 'text-cyan-300' : 'text-slate-500'}
            ">{phase.label}</span>
            {#if report && count > 0 && sev}
              <span class="absolute -top-1 -right-1 text-[9px] font-bold px-1.5 py-0.5 rounded-full {SEV_CONFIG[sev].badge}">
                {count}
              </span>
            {:else if report}
              <span class="absolute -top-1 -right-1 text-[9px] font-bold px-1 py-0.5 rounded-full bg-green-700 text-white">✓</span>
            {/if}
          </button>
          {#if i < KILL_CHAIN.length - 1}
            <div class="w-6 flex items-center justify-center">
              <div class="h-px w-full bg-slate-700"></div>
              <span class="text-slate-700 text-xs">›</span>
            </div>
          {/if}
        {/each}
      </div>
    </div>

    <!-- Input form -->
    {#if !report && !scanning}
      <div class="max-w-2xl mx-auto">
        <div class="bg-slate-900 border border-slate-700 rounded-xl p-6">
          <label for="scan-target" class="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Target URL or Domain</label>
          <div class="flex gap-2">
            <div class="flex-1 relative">
              <span class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600 font-mono text-sm">$</span>
              <input
                id="scan-target"
                type="text"
                bind:value={target}
                onkeydown={handleKeydown}
                placeholder="example.com"
                class="w-full bg-slate-950 border border-slate-700 rounded-lg pl-7 pr-4 py-3 text-slate-100 font-mono text-sm
                  placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-all"
              />
            </div>
            <button
              onclick={runScan}
              disabled={!target.trim()}
              class="px-5 py-3 bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-800 disabled:text-slate-600
                text-white font-bold rounded-lg transition-all text-sm whitespace-nowrap"
            >
              SCAN
            </button>
          </div>

          <!-- Quick examples -->
          <div class="mt-3 flex flex-wrap gap-2">
            <span class="text-[10px] text-slate-600 font-mono">Try:</span>
            {#each EXAMPLE_TARGETS as ex}
              <button
                onclick={() => { target = ex; }}
                class="text-[10px] font-mono text-cyan-600 hover:text-cyan-400 transition-colors border border-slate-800 hover:border-cyan-800 px-2 py-0.5 rounded"
              >
                {ex}
              </button>
            {/each}
          </div>

          <!-- What we check -->
          <div class="mt-5 pt-4 border-t border-slate-800 grid grid-cols-2 md:grid-cols-4 gap-3">
            {#each KILL_CHAIN as phase}
              <div class="text-center">
                <div class="text-lg mb-1">{phase.icon}</div>
                <div class="text-[10px] font-mono text-slate-500 uppercase">{phase.label}</div>
              </div>
            {/each}
          </div>
        </div>
      </div>
    {/if}

    <!-- Scanning state -->
    {#if scanning}
      <div class="max-w-2xl mx-auto text-center py-16">
        <div class="mb-6 text-5xl animate-pulse">🔬</div>
        <h2 class="text-xl font-bold text-cyan-400 mb-2 font-mono">Scanning Target…</h2>
        <p class="text-slate-500 text-sm mb-8 font-mono">{target}</p>
        <div class="space-y-2">
          {#each KILL_CHAIN as phase}
            <div class="flex items-center gap-3 bg-slate-900 border border-slate-800 rounded-lg px-4 py-2.5 text-left">
              <span class="text-base">{phase.icon}</span>
              <span class="text-xs font-mono text-slate-400 flex-1">{phase.fullLabel}</span>
              <div class="flex gap-1">
                {#each Array(3) as _, i}
                  <div class="w-1.5 h-1.5 rounded-full bg-cyan-500/40 animate-pulse" style="animation-delay: {i * 150}ms"></div>
                {/each}
              </div>
            </div>
          {/each}
        </div>
        <p class="mt-6 text-xs text-slate-600 font-mono">Probing headers · DNS · cookies · sensitive files · CSP · CORS…</p>
      </div>
    {/if}

    <!-- Error state -->
    {#if errorMsg}
      <div class="max-w-2xl mx-auto mt-4">
        <div class="bg-red-950/30 border border-red-500/40 rounded-xl p-5">
          <h3 class="text-red-400 font-bold font-mono mb-1">Scan Failed</h3>
          <p class="text-red-300/70 text-sm font-mono">{errorMsg}</p>
          <button onclick={reset} class="mt-3 text-xs text-slate-400 hover:text-white transition-colors font-mono">
            ← Try Again
          </button>
        </div>
      </div>
    {/if}

    <!-- Results -->
    {#if report}
      <!-- Summary header -->
      <div class="mb-6 bg-slate-900 border border-slate-700 rounded-xl p-5">
        <div class="flex flex-col md:flex-row md:items-start gap-5">

          <!-- Target info -->
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2 mb-1">
              <span class="text-xs font-mono text-slate-500 uppercase tracking-wider">Target</span>
              {#if report.serverInfo.https}
                <span class="text-[10px] bg-green-900/60 text-green-400 border border-green-700/50 px-1.5 py-0.5 rounded font-mono">HTTPS ✓</span>
              {:else}
                <span class="text-[10px] bg-red-900/60 text-red-400 border border-red-700/50 px-1.5 py-0.5 rounded font-mono">HTTP ⚠</span>
              {/if}
            </div>
            <div class="font-mono text-lg text-cyan-300 truncate">{report.domain}</div>
            <div class="text-xs text-slate-500 font-mono mt-1 truncate">{report.resolvedUrl}</div>
            {#if report.serverInfo.technologies.length > 0}
              <div class="flex flex-wrap gap-1 mt-2">
                {#each report.serverInfo.technologies as tech}
                  <span class="text-[10px] font-mono bg-indigo-950/40 text-indigo-300 border border-indigo-800/50 px-2 py-0.5 rounded">{tech}</span>
                {/each}
              </div>
            {/if}
            {#if report.serverInfo.server}
              <div class="text-[10px] font-mono text-slate-600 mt-1">Server: {report.serverInfo.server}</div>
            {/if}
          </div>

          <!-- Risk score -->
          <div class="flex flex-col items-center">
            <div class="relative w-24 h-24 flex items-center justify-center">
              <div class="absolute inset-0 rounded-full ring-4 {RISK_LEVEL_CONFIG[report.riskLevel].ring} {RISK_LEVEL_CONFIG[report.riskLevel].bg}"></div>
              <div class="text-center z-10">
                <div class="text-3xl font-black {RISK_LEVEL_CONFIG[report.riskLevel].color}">{report.riskScore}</div>
                <div class="text-[9px] font-mono text-slate-500 mt-0.5">/100</div>
              </div>
            </div>
            <div class="mt-2 text-[10px] font-black font-mono uppercase tracking-wider {RISK_LEVEL_CONFIG[report.riskLevel].color}">{RISK_LEVEL_CONFIG[report.riskLevel].label}</div>
          </div>

          <!-- Severity counts -->
          <div class="grid grid-cols-5 gap-2">
            {#each (['critical', 'high', 'medium', 'low', 'info'] as Severity[]) as sev}
              {@const cfg = SEV_CONFIG[sev]}
              <div class="text-center">
                <div class="text-xl font-black {cfg.text}">{report.summary[sev]}</div>
                <div class="text-[9px] font-mono uppercase {cfg.text}">{cfg.label}</div>
              </div>
            {/each}
          </div>
        </div>

        <!-- Phase status bar -->
        <div class="mt-4 pt-4 border-t border-slate-800 flex flex-wrap gap-2">
          {#each report.phases as phase}
            <div class="flex items-center gap-1.5 text-[10px] font-mono
              {phase.status === 'error' ? 'text-red-400' : phase.findings.some(f => ['critical','high'].includes(f.severity)) ? 'text-orange-400' : 'text-slate-500'}
            ">
              <span>{phase.status === 'error' ? '✗' : '✓'}</span>
              <span>{phase.label}</span>
              <span class="text-slate-700">({formatDuration(phase.durationMs)})</span>
            </div>
          {/each}
          <div class="ml-auto text-[10px] font-mono text-slate-600">
            Total: {formatDuration(report.durationMs)} · {report.summary.total} findings
          </div>
        </div>
      </div>

      <!-- Phase filter tabs + severity filter -->
      <div class="mb-4 flex flex-col sm:flex-row gap-3">
        <!-- Phase tabs -->
        <div class="flex flex-wrap gap-1.5 flex-1">
          <button
            onclick={() => activePhase = 'all'}
            class="text-xs font-mono px-3 py-1.5 rounded border transition-all
              {activePhase === 'all' ? 'bg-cyan-950/40 border-cyan-500/50 text-cyan-300' : 'border-slate-700 text-slate-500 hover:border-slate-600 hover:text-slate-300'}
            "
          >
            ALL ({report.summary.total})
          </button>
          {#each KILL_CHAIN as phase}
            {@const count = phaseFindingCount(phase.id as KillChainPhase)}
            {@const sev = phaseHighestSeverity(phase.id as KillChainPhase)}
            <button
              onclick={() => activePhase = activePhase === (phase.id as KillChainPhase) ? 'all' : (phase.id as KillChainPhase)}
              class="text-xs font-mono px-3 py-1.5 rounded border transition-all
                {activePhase === phase.id ? 'border-cyan-500/50 text-cyan-300 bg-cyan-950/40' : 'border-slate-700 text-slate-500 hover:border-slate-600 hover:text-slate-300'}
              "
            >
              {phase.icon} {phase.label}
              {#if count > 0 && sev}
                <span class="ml-1 px-1 rounded {SEV_CONFIG[sev].badge} text-[9px]">{count}</span>
              {:else}
                <span class="ml-1 text-green-600">✓</span>
              {/if}
            </button>
          {/each}
        </div>

        <!-- Severity filter -->
        <select
          bind:value={filterSeverity}
          class="text-xs font-mono bg-slate-900 border border-slate-700 rounded px-3 py-1.5 text-slate-300 focus:outline-none focus:border-cyan-500"
        >
          <option value="all">All Severities</option>
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
          <option value="info">Info</option>
        </select>
      </div>

      <!-- Phase info banner -->
      {#if activePhase !== 'all'}
        {@const phase = KILL_CHAIN.find(p => p.id === activePhase)}
        {#if phase}
          <div class="mb-4 bg-slate-900/60 border border-slate-700 rounded-lg px-4 py-3 flex items-center gap-3">
            <span class="text-2xl">{phase.icon}</span>
            <div>
              <div class="font-bold text-slate-200 text-sm">{phase.fullLabel}</div>
              <div class="text-xs text-slate-500 font-mono">
                {#if activePhase === 'recon'}Intelligence gathering: headers, DNS (SPF/DMARC), technology fingerprinting{/if}
                {#if activePhase === 'weaponization'}Attack surface: vulnerable libraries, file uploads, dangerous JS patterns, exposed secrets{/if}
                {#if activePhase === 'delivery'}Delivery vectors: CSRF, mixed content, open redirects, SRI, phishing indicators{/if}
                {#if activePhase === 'exploitation'}Vulnerability exploitation: security headers, CSP quality, CORS, clickjacking, HTTPS{/if}
                {#if activePhase === 'installation'}Persistence: cookie flags (HttpOnly, Secure, SameSite), service workers, localStorage{/if}
                {#if activePhase === 'c2'}C2 channels: WebSocket security, postMessage validation, suspicious external scripts{/if}
                {#if activePhase === 'actions'}Objectives: sensitive file exposure, robots.txt disclosure, hidden path enumeration{/if}
              </div>
            </div>
          </div>
        {/if}
      {/if}

      <!-- Findings list -->
      {@const findings = filteredFindings()}
      {#if findings.length === 0}
        <div class="text-center py-12 text-slate-600">
          <div class="text-4xl mb-3">✅</div>
          <div class="font-mono text-sm">No findings for this filter combination.</div>
        </div>
      {:else}
        <div class="space-y-2">
          {#each findings as finding}
            {@const cfg = SEV_CONFIG[finding.severity]}
            {@const expanded = expandedFindings.has(finding.id)}
            <div class="border {cfg.border} {cfg.bg} rounded-lg overflow-hidden transition-all">
              <!-- Finding header (always visible) -->
              <button
                onclick={() => toggleFinding(finding.id)}
                class="w-full flex items-start gap-3 px-4 py-3 text-left hover:bg-white/5 transition-colors"
              >
                <!-- Severity badge -->
                <span class="flex-shrink-0 text-[10px] font-black uppercase px-2 py-0.5 rounded {cfg.badge} mt-0.5">
                  {finding.severity}
                </span>

                <!-- Title + metadata -->
                <div class="flex-1 min-w-0">
                  <div class="font-semibold text-sm text-slate-100">{finding.title}</div>
                  <div class="flex flex-wrap gap-2 mt-1">
                    {#if finding.cwe}
                      <span class="text-[10px] font-mono text-slate-500 border border-slate-700 px-1.5 py-0.5 rounded">{finding.cwe}</span>
                    {/if}
                    {#if finding.owasp}
                      <span class="text-[10px] font-mono text-indigo-500 border border-indigo-900 px-1.5 py-0.5 rounded">{finding.owasp}</span>
                    {/if}
                    {#if finding.cvss}
                      <span class="text-[10px] font-mono text-orange-400 border border-orange-900 px-1.5 py-0.5 rounded">CVSS {finding.cvss}</span>
                    {/if}
                  </div>
                </div>

                <!-- Expand icon -->
                <span class="text-slate-600 flex-shrink-0 text-sm transition-transform {expanded ? 'rotate-180' : ''}">▼</span>
              </button>

              <!-- Expanded details -->
              {#if expanded}
                <div class="px-4 pb-4 pt-1 space-y-3 border-t border-white/5">

                  <div>
                    <div class="text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1">Description</div>
                    <p class="text-sm text-slate-300 leading-relaxed">{finding.description}</p>
                  </div>

                  {#if finding.evidence}
                    <div>
                      <div class="text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1">Evidence</div>
                      <pre class="text-xs font-mono text-amber-300/80 bg-slate-950/60 border border-slate-800 rounded p-3 overflow-x-auto whitespace-pre-wrap">{finding.evidence}</pre>
                    </div>
                  {/if}

                  <div>
                    <div class="text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1">Remediation</div>
                    <p class="text-sm text-green-300/80 leading-relaxed font-mono text-xs">{finding.remediation}</p>
                  </div>

                  {#if finding.references?.length}
                    <div>
                      <div class="text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1">References</div>
                      <div class="flex flex-wrap gap-2">
                        {#each finding.references as ref}
                          <a href={ref} target="_blank" rel="noopener noreferrer"
                            class="text-[10px] font-mono text-cyan-500 hover:text-cyan-300 transition-colors underline underline-offset-2"
                          >{ref}</a>
                        {/each}
                      </div>
                    </div>
                  {/if}
                </div>
              {/if}
            </div>
          {/each}
        </div>

        <!-- Export JSON hint -->
        <div class="mt-6 text-center">
          <button
            onclick={() => {
              const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `vuln-scan-${report?.domain ?? 'target'}-${Date.now()}.json`;
              a.click();
              URL.revokeObjectURL(url);
            }}
            class="text-xs font-mono text-slate-500 hover:text-cyan-400 transition-colors border border-slate-700 hover:border-cyan-700 px-4 py-2 rounded"
          >
            ↓ Export Full Report (JSON)
          </button>
        </div>
      {/if}
    {/if}

  </div>

  <!-- Footer disclaimer -->
  <div class="border-t border-slate-900 py-6 mt-8">
    <div class="max-w-7xl mx-auto px-4 text-center text-xs text-slate-700 font-mono">
      This tool performs <strong class="text-slate-600">passive security analysis only</strong>.
      No exploit payloads are sent. Only scan systems you own or have written permission to test.
      Always comply with your bug bounty program's scope.
    </div>
  </div>

</div>
