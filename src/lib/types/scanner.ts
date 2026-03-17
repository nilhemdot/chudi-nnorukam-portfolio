export type Severity = 'critical' | 'high' | 'medium' | 'low' | 'info';

export type KillChainPhase =
	| 'recon'
	| 'weaponization'
	| 'delivery'
	| 'exploitation'
	| 'installation'
	| 'c2'
	| 'actions';

export interface Finding {
	id: string;
	phase: KillChainPhase;
	severity: Severity;
	title: string;
	description: string;
	evidence?: string;
	remediation: string;
	cwe?: string;
	owasp?: string;
	cvss?: number;
	references?: string[];
}

export interface PhaseResult {
	phase: KillChainPhase;
	label: string;
	icon: string;
	status: 'pending' | 'scanning' | 'complete' | 'error' | 'skipped';
	durationMs: number;
	findings: Finding[];
	error?: string;
}

export interface ScanSummary {
	critical: number;
	high: number;
	medium: number;
	low: number;
	info: number;
	total: number;
}

export interface ServerInfo {
	server?: string;
	poweredBy?: string;
	statusCode: number;
	https: boolean;
	technologies: string[];
}

export interface ScanReport {
	target: string;
	resolvedUrl: string;
	domain: string;
	startedAt: string;
	completedAt: string;
	durationMs: number;
	riskScore: number;
	riskLevel: 'critical' | 'high' | 'medium' | 'low' | 'minimal';
	summary: ScanSummary;
	phases: PhaseResult[];
	findings: Finding[];
	serverInfo: ServerInfo;
}
