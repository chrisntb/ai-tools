export interface NoVal {
	set: boolean;
	infinite: boolean;
	number: number;
}

export interface Node {
	name: string;
	address: string;
	hostname: string;
	architecture: string;
	operating_system: string;
	state: string[];
	reason?: string;
	reason_set_by_user?: string;
	cores: number;
	cpus: number;
	effective_cpus: number;
	sockets: number;
	threads: number;
	real_memory: number;
	alloc_memory: number;
	alloc_cpus: number;
	alloc_idle_cpus: number;
	cpu_load?: number;
	temporary_disk: number;
	weight: number;
	gres?: string;
	gres_used?: string;
	features?: string[];
	active_features?: string[];
	partitions: string[];
	boot_time?: NoVal;
	last_busy?: NoVal;
	slurmd_start_time?: NoVal;
	version?: string;
}

export interface ExitCode {
	status: string[];
	return_code: NoVal;
}

export interface Job {
	job_id: number;
	name: string;
	account: string;
	cluster: string;
	partition: string;
	qos?: string;
	user_name: string;
	group_name?: string;
	job_state: string[];
	state_reason?: string;
	submit_time?: NoVal;
	start_time?: NoVal;
	end_time?: NoVal;
	time_limit?: NoVal;
	cpus?: NoVal;
	node_count?: NoVal;
	tasks?: NoVal;
	nodes?: string;
	batch_host?: string;
	command?: string;
	current_working_directory?: string;
	standard_output?: string;
	standard_error?: string;
	priority?: NoVal;
	dependency?: string;
	tres_req_str?: string;
	tres_alloc_str?: string;
	memory_per_cpu?: NoVal;
	memory_per_node?: NoVal;
	flags?: string[];
	requeue?: boolean;
	hold?: boolean;
	batch_flag?: boolean;
	comment?: string;
	restart_cnt?: number;
	resv_name?: string;
	exit_code?: ExitCode;
}

export interface Partition {
	name: string;
	cluster?: string;
	alternate?: string;
	nodes: { configured: string; total: number };
	accounts?: { allowed?: string; deny?: string };
	groups?: { allowed?: string };
	qos?: { allowed?: string; deny?: string; assigned?: string };
	tres?: { billing_weights?: string; configured?: string };
	cpus: { total: number };
	defaults?: { memory_per_cpu?: number; time?: NoVal };
	maximums?: { nodes?: NoVal; time?: NoVal; cpus_per_node?: NoVal };
	minimums?: { nodes?: number };
	priority?: { job_factor?: number; tier?: number };
	partition: { state: string[] };
}

export interface DbCoordinator {
	name: string;
	direct: boolean;
}

export interface DbAssociationJobLimits {
	running: NoVal;
	submitted: NoVal;
	per_wall_clock: NoVal;
}

export interface DbAssociationUsage {
	cpu: number;
	submitted_jobs: number;
	elapsed_cpu_seconds: number;
}

export interface DbAssociation {
	id: number;
	cluster: string;
	account: string;
	user: string;
	partition: string;
	parent_account: string;
	default_qos: string;
	qos: string[];
	is_default: boolean;
	shares_raw: number;
	priority: NoVal;
	comment: string;
	flags: string[];
	max: {
		jobs: DbAssociationJobLimits;
		wall_clock: NoVal;
	};
	min: {
		priority_threshold: NoVal;
	};
	usage: DbAssociationUsage;
}

export interface DbAccount {
	name: string;
	description?: string;
	organization?: string;
	coordinators: DbCoordinator[];
	associations: DbAssociation[];
	flags: string[];
}

export interface DbUser {
	name: string;
	default_account: string;
	default_wckey: string;
	admin_level: 'none' | 'operator' | 'administrator';
	associations: DbAssociation[];
	coordinators: DbCoordinator[];
	flags: string[];
}

export interface WCKey {
	name: string;
	cluster: string;
	user: string;
	flags: string[];
}

export interface DbTres {
	id: number;
	type: 'cpu' | 'mem' | 'node' | 'billing' | 'gres' | 'license' | 'bb';
	name: string;
	count?: number;
}

export interface License {
	name: string;
	total: number;
	used: number;
	free: number;
	remote: boolean;
}

export interface QOS {
	name: string;
	description: string;
	priority: number;
	flags: string[];
	max_jobs_per_user: NoVal;
	max_submit_jobs_per_user: NoVal;
	max_wall_clock: NoVal;
	max_tres_per_job: string;
	max_tres_per_user: string;
	min_tres_per_job: string;
	grp_jobs: NoVal;
	grp_submit_jobs: NoVal;
	grp_tres: string;
	preempt: string[];
	preempt_mode: string;
	usage_factor: number;
	usage_threshold: NoVal;
}

export interface Reservation {
	name: string;
	accounts?: string;
	groups?: string;
	users?: string;
	licenses?: string;
	features?: string;
	flags: string[];
	partition?: string;
	node_list?: string;
	node_count: number;
	core_count?: number;
	start_time?: NoVal;
	end_time?: NoVal;
	tres?: string;
}
