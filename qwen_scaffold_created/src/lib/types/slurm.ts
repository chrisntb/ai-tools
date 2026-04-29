export interface NoValUint32 {
	set: boolean;
	infinite: boolean;
	number: number;
}

export interface NoValUint64 {
	set: boolean;
	infinite: boolean;
	number: number;
}

export interface ExitCode {
	status: ("SUCCESS" | "ERROR" | "TIMEOUT")[];
	return_code: NoValUint32;
}

// --- Nodes ---
export type NodeState =
	| "ALLOCATED"
	| "IDLE"
	| "DRAINING"
	| "DOWN"
	| "DRAINED"
	| "MIXED"
	| "COMPLETING"
	| "UNKNOWN";

export interface Node {
	name: string;
	address: string;
	hostname: string;
	architecture: string;
	operating_system: string;
	state: NodeState[];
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
	cpu_load: number;
	temporary_disk: number;
	weight: number;
	gres: string;
	gres_used: string;
	features: string[];
	active_features: string[];
	partitions: string[];
	boot_time: NoValUint64;
	last_busy: NoValUint64;
	slurmd_start_time: NoValUint64;
	version: string;
}

export interface NodesResponse {
	nodes: Node[];
}

// --- Jobs ---
export type JobState =
	| "RUNNING"
	| "PENDING"
	| "COMPLETED"
	| "FAILED"
	| "CANCELLED"
	| "TIMEOUT"
	| "NODE_FAIL"
	| "PREEMPTED"
	| "SUSPENDED";

export interface Job {
	job_id: number;
	name: string;
	account: string;
	cluster: string;
	partition: string;
	qos: string;
	user_name: string;
	group_name: string;
	job_state: JobState[];
	state_reason?: string;
	submit_time: NoValUint64;
	start_time: NoValUint64;
	end_time: NoValUint64;
	time_limit: NoValUint32;
	cpus: NoValUint32;
	node_count: NoValUint32;
	tasks: NoValUint32;
	nodes?: string;
	batch_host?: string;
	command?: string;
	current_working_directory?: string;
	standard_output?: string;
	standard_error?: string;
	priority: NoValUint32;
	dependency?: string;
	tres_req_str: string;
	tres_alloc_str: string;
	memory_per_cpu: NoValUint64;
	memory_per_node: NoValUint64;
	flags: string[];
	requeue?: boolean;
	hold?: boolean;
	batch_flag?: boolean;
	comment?: string;
	restart_cnt: number;
	resv_name?: string;
	exit_code?: ExitCode;
}

export interface JobsResponse {
	jobs: Job[];
}

// --- Partitions ---
export type PartitionState = "UP" | "DOWN" | "DRAIN" | "INACTIVE";

export interface Partition {
	name: string;
	cluster: string;
	nodes: {
		configured: string;
		total: number;
	};
	cpus: {
		total: number;
	};
	defaults: {
		memory_per_cpu: number;
		time: NoValUint32;
	};
	maximums: {
		nodes: NoValUint32;
		time: NoValUint32;
		cpus_per_node: NoValUint32;
	};
	minimums: {
		nodes: number;
	};
	qos: {
		allowed: string;
		deny: string;
		assigned: string;
	};
	tres: {
		configured: string;
	};
	priority: {
		job_factor: number;
		tier: number;
	};
	partition: {
		state: PartitionState[];
	};
}

export interface PartitionsResponse {
	partitions: Partition[];
}

// --- Reservations ---
export type ReservationFlag =
	| "MAINT"
	| "IGNORE_JOBS"
	| "SPEC_NODES"
	| "DAILY"
	| "WEEKLY"
	| "LICENSE_ONLY"
	| "OVERLAP"
	| "STATIC_ALLOC";

export interface Reservation {
	name: string;
	accounts: string;
	groups: string;
	users: string;
	licenses: string;
	features: string;
	flags: ReservationFlag[];
	partition: string;
	node_list: string;
	node_count: number;
	core_count: number;
	start_time: NoValUint64;
	end_time: NoValUint64;
	tres: string;
}

export interface ReservationsResponse {
	reservations: Reservation[];
}

// --- Accounts (slurmdb) ---
export interface Account {
	name: string;
	organization: string;
	description: string;
	parent_account: string;
	flags: string[];
	associations: Association[];
}

export interface AccountsResponse {
	accounts: Account[];
}

// --- Users (slurmdb) ---
export interface DbUser {
	name: string;
	emails: string[];
	default_account: string;
	admin_level: "None" | "Operator" | "Administrator";
	associations: Association[];
}

export interface UsersResponse {
	users: DbUser[];
}

// --- Associations ---
export interface DbTres {
	id: number;
	type: "cpu" | "mem" | "node" | "billing" | "gres" | "license" | "bb";
	name: string;
	count?: number;
}

export interface Association {
	cluster: string;
	account: string;
	user: string;
	partition: string;
	flags: string[];
	max_jobs: DbAssociationJobLimits;
	min_priority: NoValUint32;
	default_qos: string;
	fairshare: number;
	grps_tres: DbTres[];
	grps_tres_mins: DbTres[];
	grps_tres_run_mins: DbTres[];
	tres: DbTres[];
	tres_mins: DbTres[];
	tres_run_mins: DbTres[];
}

export interface DbAssociationJobLimits {
	running: NoValUint32;
	submitted: NoValUint32;
	per_wall_clock: NoValUint32;
}

// --- Slurmctld Status ---
export interface SlurmctldStatus {
	running: boolean;
	pid: number;
	primary_ip: string;
	primary_port: number;
}
