/** Types aligned with `slurm-openapi-full.json` components (Slurm REST API v0.0.39 / slurmdb v0.0.44). */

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

export type NodeState =
	| 'ALLOCATED'
	| 'IDLE'
	| 'DRAINING'
	| 'DOWN'
	| 'DRAINED'
	| 'MIXED'
	| 'COMPLETING'
	| 'UNKNOWN';

export interface Node {
	name: string;
	address: string;
	hostname: string;
	architecture: string;
	operating_system: string;
	state: NodeState[];
	cores: number;
	cpus: number;
	effective_cpus: number;
	sockets: number;
	threads: number;
	real_memory: number;
	alloc_memory: number;
	alloc_cpus: number;
	alloc_idle_cpus: number;
	temporary_disk: number;
	weight: number;
	partitions: string[];
	reason?: string;
	reason_set_by_user?: string;
	cpu_load?: number;
	gres?: string;
	gres_used?: string;
	features?: string[];
	active_features?: string[];
	version?: string;
	boot_time?: NoValUint64;
	last_busy?: NoValUint64;
	slurmd_start_time?: NoValUint64;
}

export interface NodesResponse {
	nodes?: Node[];
}

export type JobState =
	| 'RUNNING'
	| 'PENDING'
	| 'COMPLETED'
	| 'FAILED'
	| 'CANCELLED'
	| 'TIMEOUT'
	| 'NODE_FAIL'
	| 'PREEMPTED'
	| 'SUSPENDED';

export interface ExitCode {
	status?: string[];
	return_code?: NoValUint32;
}

export interface Job {
	job_id: number;
	name: string;
	account: string;
	cluster: string;
	partition: string;
	user_name: string;
	job_state: JobState[];
	qos?: string;
	group_name?: string;
	state_reason?: string;
	submit_time?: NoValUint64;
	start_time?: NoValUint64;
	end_time?: NoValUint64;
	time_limit?: NoValUint32;
	cpus?: NoValUint32;
	node_count?: NoValUint32;
	tasks?: NoValUint32;
	nodes?: string;
	batch_host?: string;
	command?: string;
	current_working_directory?: string;
	standard_output?: string;
	standard_error?: string;
	priority?: NoValUint32;
	dependency?: string;
	tres_req_str?: string;
	tres_alloc_str?: string;
	memory_per_cpu?: NoValUint64;
	memory_per_node?: NoValUint64;
	flags?: string[];
	requeue?: boolean;
	hold?: boolean;
	batch_flag?: boolean;
	comment?: string;
	restart_cnt?: number;
	resv_name?: string;
	exit_code?: ExitCode;
}

export interface JobsResponse {
	jobs?: Job[];
}

export type PartitionSchedulerState = 'UP' | 'DOWN' | 'DRAIN' | 'INACTIVE';

export interface Partition {
	name: string;
	cluster?: string;
	nodes?: { configured?: string; total?: number };
	cpus?: { total?: number };
	defaults?: {
		memory_per_cpu?: number;
		time?: NoValUint32;
	};
	maximums?: {
		nodes?: NoValUint32;
		time?: NoValUint32;
		cpus_per_node?: NoValUint32;
	};
	minimums?: { nodes?: number };
	qos?: {
		allowed?: string;
		deny?: string;
		assigned?: string;
	};
	tres?: { configured?: string };
	priority?: { job_factor?: number; tier?: number };
	partition?: {
		state?: PartitionSchedulerState[];
	};
}

export interface PartitionsResponse {
	partitions?: Partition[];
}
