// Mock data extracted from the Slurm OpenAPI spec examples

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
	boot_time?: NoValUint64;
	last_busy?: NoValUint64;
	slurmd_start_time?: NoValUint64;
	version?: string;
}

export interface ExitCode {
	status: string[];
	return_code?: NoValUint32;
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
	submit_time?: NoValUint64;
	start_time?: NoValUint64;
	end_time?: NoValUint64;
	time_limit?: NoValUint32;
	cpus?: NoValUint32;
	node_count?: NoValUint32;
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
	batch_flag?: boolean;
	requeue?: boolean;
	memory_per_node?: NoValUint64;
	comment?: string;
	exit_code?: ExitCode;
}

export interface Partition {
	name: string;
	cluster?: string;
	nodes?: { configured?: string; total?: number };
	cpus?: { total?: number };
	defaults?: { time?: NoValUint32; memory_per_cpu?: number };
	maximums?: { time?: NoValUint32; nodes?: NoValUint32; cpus_per_node?: NoValUint32 };
	minimums?: { nodes?: number };
	qos?: { assigned?: string; allowed?: string; deny?: string };
	priority?: { job_factor?: number; tier?: number };
	partition?: { state?: string[] };
	tres?: { configured?: string };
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
	start_time?: NoValUint64;
	end_time?: NoValUint64;
	tres?: string;
}

export interface DbCoordinator {
	name: string;
	direct: boolean;
}

export interface DbTres {
	id: number;
	type: string;
	name: string;
}

export interface DbAssociationJobLimits {
	running: NoValUint32;
	submitted: NoValUint32;
	per_wall_clock: NoValUint32;
}

export interface DbAssociationMax {
	jobs: DbAssociationJobLimits;
	tres_per_job: DbTres[];
	tres_per_hour: DbTres[];
	tres_per_day: DbTres[];
	tres_per_week: DbTres[];
	tres_per_minute: DbTres[];
	wall_clock: NoValUint32;
}

export interface DbAssociationMin {
	priority_threshold: NoValUint32;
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
	priority: NoValUint32;
	comment: string;
	flags: string[];
	max: DbAssociationMax;
	min: DbAssociationMin;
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
	admin_level: string;
	flags: string[];
	coordinators: DbCoordinator[];
	associations: DbAssociation[];
}

// ── Nodes ─────────────────────────────────────

export const nodes: Node[] = [
	{
		name: "n001", address: "10.0.1.1", hostname: "n001", architecture: "x86_64",
		operating_system: "Linux 5.15.0", state: ["ALLOCATED"], cores: 16, cpus: 32,
		effective_cpus: 32, sockets: 2, threads: 2, real_memory: 131072, alloc_memory: 65536,
		alloc_cpus: 24, alloc_idle_cpus: 8, cpu_load: 78, temporary_disk: 204800, weight: 1,
		gres: "gpu:a100:4", gres_used: "gpu:a100:4(IDX:0-3)",
		features: ["avx512", "infiniband"], active_features: ["avx512", "infiniband"],
		partitions: ["compute", "debug"], version: "23.11.4",
		boot_time: { set: true, infinite: false, number: 1739596800 },
		last_busy: { set: true, infinite: false, number: 1742083140 },
		slurmd_start_time: { set: true, infinite: false, number: 1739596800 },
	},
	{
		name: "n002", address: "10.0.1.2", hostname: "n002", architecture: "x86_64",
		operating_system: "Linux 5.15.0", state: ["MIXED"], cores: 16, cpus: 32,
		effective_cpus: 32, sockets: 2, threads: 2, real_memory: 131072, alloc_memory: 32768,
		alloc_cpus: 16, alloc_idle_cpus: 16, cpu_load: 45, temporary_disk: 204800, weight: 1,
		features: ["avx512", "infiniband"], active_features: ["avx512", "infiniband"],
		partitions: ["compute"], version: "23.11.4",
		boot_time: { set: true, infinite: false, number: 1740739200 },
		last_busy: { set: true, infinite: false, number: 1742083080 },
		slurmd_start_time: { set: true, infinite: false, number: 1740739200 },
	},
	{
		name: "n003", address: "10.0.1.3", hostname: "n003", architecture: "x86_64",
		operating_system: "Linux 5.15.0", state: ["IDLE"], cores: 16, cpus: 32,
		effective_cpus: 32, sockets: 2, threads: 2, real_memory: 131072, alloc_memory: 0,
		alloc_cpus: 0, alloc_idle_cpus: 32, cpu_load: 2, temporary_disk: 204800, weight: 1,
		features: ["avx512"], active_features: ["avx512"],
		partitions: ["compute", "debug"], version: "23.11.4",
		boot_time: { set: true, infinite: false, number: 1741478400 },
		last_busy: { set: true, infinite: false, number: 1742079600 },
		slurmd_start_time: { set: true, infinite: false, number: 1741478400 },
	},
	{
		name: "n004", address: "10.0.1.4", hostname: "n004", architecture: "x86_64",
		operating_system: "Linux 5.15.0", state: ["DRAINING"],
		reason: "Scheduled maintenance", reason_set_by_user: "sysadmin",
		cores: 16, cpus: 32, effective_cpus: 32, sockets: 2, threads: 2, real_memory: 131072,
		alloc_memory: 16384, alloc_cpus: 8, alloc_idle_cpus: 0, cpu_load: 22,
		temporary_disk: 204800, weight: 1, features: ["avx512", "infiniband"],
		active_features: ["avx512"], partitions: ["compute"], version: "23.11.4",
		boot_time: { set: true, infinite: false, number: 1737196800 },
		last_busy: { set: true, infinite: false, number: 1742081400 },
		slurmd_start_time: { set: true, infinite: false, number: 1737196800 },
	},
	{
		name: "n005", address: "10.0.1.5", hostname: "n005", architecture: "x86_64",
		operating_system: "Linux 5.15.0", state: ["DOWN"],
		reason: "Hardware failure", reason_set_by_user: "slurm",
		cores: 16, cpus: 32, effective_cpus: 32, sockets: 2, threads: 2, real_memory: 131072,
		alloc_memory: 0, alloc_cpus: 0, alloc_idle_cpus: 0, temporary_disk: 204800, weight: 1,
		partitions: ["compute"], version: "23.11.4",
		boot_time: { set: false, infinite: false, number: 0 },
		last_busy: { set: true, infinite: false, number: 1741910400 },
		slurmd_start_time: { set: false, infinite: false, number: 0 },
	},
	{
		name: "n006", address: "10.0.1.6", hostname: "n006", architecture: "aarch64",
		operating_system: "Linux 5.15.0", state: ["IDLE"], cores: 32, cpus: 64,
		effective_cpus: 64, sockets: 2, threads: 2, real_memory: 262144, alloc_memory: 0,
		alloc_cpus: 0, alloc_idle_cpus: 64, cpu_load: 1, temporary_disk: 512000, weight: 2,
		gres: "gpu:h100:8", gres_used: "",
		features: ["arm", "infiniband"], active_features: ["arm", "infiniband"],
		partitions: ["gpu"], version: "23.11.4",
		boot_time: { set: true, infinite: false, number: 1741651200 },
		last_busy: { set: true, infinite: false, number: 1742076000 },
		slurmd_start_time: { set: true, infinite: false, number: 1741651200 },
	},
	{
		name: "n007", address: "10.0.1.7", hostname: "n007", architecture: "x86_64",
		operating_system: "Linux 5.15.0", state: ["DRAINED"],
		reason: "Maintenance complete, pending reboot", reason_set_by_user: "sysadmin",
		cores: 16, cpus: 32, effective_cpus: 32, sockets: 2, threads: 2, real_memory: 131072,
		alloc_memory: 0, alloc_cpus: 0, alloc_idle_cpus: 0, temporary_disk: 204800, weight: 1,
		partitions: ["compute"], version: "23.11.4",
		boot_time: { set: true, infinite: false, number: 1742079600 },
		last_busy: { set: true, infinite: false, number: 1741824000 },
		slurmd_start_time: { set: true, infinite: false, number: 1742079600 },
	},
];

// ── Jobs ──────────────────────────────────────

export const jobs: Job[] = [
	{
		job_id: 100421, name: "md-simulation", account: "physics", cluster: "hpc01",
		partition: "compute", qos: "normal", user_name: "alice", group_name: "physics",
		job_state: ["RUNNING"],
		submit_time: { set: true, infinite: false, number: 1742076000 },
		start_time: { set: true, infinite: false, number: 1742079600 },
		end_time: { set: false, infinite: false, number: 0 },
		time_limit: { set: true, infinite: false, number: 240 },
		cpus: { set: true, infinite: false, number: 32 },
		node_count: { set: true, infinite: false, number: 1 },
		nodes: "n001", batch_host: "n001",
		command: "/home/alice/jobs/md_run.sh",
		current_working_directory: "/scratch/alice/md-sim-001",
		standard_output: "/scratch/alice/md-sim-001/slurm-%j.out",
		standard_error: "/scratch/alice/md-sim-001/slurm-%j.err",
		priority: { set: true, infinite: false, number: 4872 },
		tres_req_str: "cpu=32,mem=128G,node=1",
		tres_alloc_str: "cpu=32,mem=128G,node=1",
		batch_flag: true, requeue: true,
		memory_per_node: { set: true, infinite: false, number: 131072 },
	},
	{
		job_id: 100422, name: "protein-fold", account: "biology", cluster: "hpc01",
		partition: "compute", qos: "high", user_name: "bob", group_name: "biology",
		job_state: ["PENDING"], state_reason: "Resources",
		submit_time: { set: true, infinite: false, number: 1742081400 },
		start_time: { set: false, infinite: false, number: 0 },
		end_time: { set: false, infinite: false, number: 0 },
		time_limit: { set: true, infinite: false, number: 480 },
		cpus: { set: true, infinite: false, number: 64 },
		node_count: { set: true, infinite: false, number: 2 },
		command: "/home/bob/protein/run.sh",
		current_working_directory: "/scratch/bob/protein-001",
		priority: { set: true, infinite: false, number: 3201 },
		tres_req_str: "cpu=64,mem=256G,node=2",
		batch_flag: true, requeue: false,
		dependency: "afterok:100421",
	},
	{
		job_id: 100425, name: "genome-seq", account: "biology", cluster: "hpc01",
		partition: "compute", qos: "normal", user_name: "dave", group_name: "biology",
		job_state: ["RUNNING"],
		submit_time: { set: true, infinite: false, number: 1742068800 },
		start_time: { set: true, infinite: false, number: 1742072400 },
		end_time: { set: false, infinite: false, number: 0 },
		time_limit: { set: true, infinite: false, number: 720 },
		cpus: { set: true, infinite: false, number: 128 },
		node_count: { set: true, infinite: false, number: 4 },
		nodes: "n002,n003,n006,n007", batch_host: "n002",
		command: "/home/dave/genome/pipeline.sh",
		current_working_directory: "/scratch/dave/genome-seq-042",
		priority: { set: true, infinite: false, number: 5100 },
		tres_req_str: "cpu=128,mem=512G,node=4",
		tres_alloc_str: "cpu=128,mem=512G,node=4",
		batch_flag: true, requeue: true,
		comment: "Whole genome sequencing — grant #2024-BIO-001",
	},
	{
		job_id: 100419, name: "data-analysis", account: "physics", cluster: "hpc01",
		partition: "compute", qos: "normal", user_name: "alice", group_name: "physics",
		job_state: ["COMPLETED"],
		submit_time: { set: true, infinite: false, number: 1741996800 },
		start_time: { set: true, infinite: false, number: 1742000400 },
		end_time: { set: true, infinite: false, number: 1742004000 },
		time_limit: { set: true, infinite: false, number: 120 },
		cpus: { set: true, infinite: false, number: 8 },
		node_count: { set: true, infinite: false, number: 1 },
		nodes: "n003", batch_host: "n003",
		command: "/home/alice/analysis/run_analysis.py",
		current_working_directory: "/scratch/alice/analysis-099",
		priority: { set: true, infinite: false, number: 2100 },
		tres_req_str: "cpu=8,mem=32G,node=1",
		tres_alloc_str: "cpu=8,mem=32G,node=1",
		batch_flag: true, requeue: true,
		exit_code: { status: ["SUCCESS"], return_code: { set: true, infinite: false, number: 0 } },
	},
	{
		job_id: 100418, name: "test-run", account: "cs", cluster: "hpc01",
		partition: "debug", qos: "debug", user_name: "carol", group_name: "cs",
		job_state: ["FAILED"],
		submit_time: { set: true, infinite: false, number: 1741910400 },
		start_time: { set: true, infinite: false, number: 1741910700 },
		end_time: { set: true, infinite: false, number: 1741911000 },
		time_limit: { set: true, infinite: false, number: 30 },
		cpus: { set: true, infinite: false, number: 4 },
		node_count: { set: true, infinite: false, number: 1 },
		nodes: "n002", batch_host: "n002",
		command: "/home/carol/test.sh",
		current_working_directory: "/home/carol",
		priority: { set: true, infinite: false, number: 1500 },
		tres_req_str: "cpu=4,mem=8G,node=1",
		tres_alloc_str: "cpu=4,mem=8G,node=1",
		batch_flag: true, requeue: false,
		exit_code: { status: ["ERROR"], return_code: { set: true, infinite: false, number: 1 } },
	},
	{
		job_id: 100416, name: "climate-model", account: "earth-sci", cluster: "hpc01",
		partition: "compute", qos: "normal", user_name: "eve", group_name: "earth-sci",
		job_state: ["CANCELLED"],
		submit_time: { set: true, infinite: false, number: 1741824000 },
		start_time: { set: true, infinite: false, number: 1741824600 },
		end_time: { set: true, infinite: false, number: 1741827600 },
		time_limit: { set: true, infinite: false, number: 1440 },
		cpus: { set: true, infinite: false, number: 256 },
		node_count: { set: true, infinite: false, number: 8 },
		command: "/home/eve/climate/run.sh",
		current_working_directory: "/scratch/eve/climate-2026",
		priority: { set: true, infinite: false, number: 3000 },
		tres_req_str: "cpu=256,mem=1T,node=8",
		batch_flag: true, requeue: false,
	},
];

// ── Partitions ────────────────────────────────

export const partitions: Partition[] = [
	{
		name: "compute", cluster: "hpc01",
		nodes: { configured: "n[001-005]", total: 5 }, cpus: { total: 160 },
		defaults: { time: { set: true, infinite: false, number: 240 }, memory_per_cpu: 4096 },
		maximums: { time: { set: true, infinite: false, number: 10080 }, nodes: { set: true, infinite: false, number: 5 } },
		minimums: { nodes: 1 },
		qos: { assigned: "normal", allowed: "normal,high" },
		priority: { job_factor: 1, tier: 1 },
		partition: { state: ["UP"] },
		tres: { configured: "cpu=160,mem=655360M,node=5" },
	},
	{
		name: "gpu", cluster: "hpc01",
		nodes: { configured: "n006", total: 1 }, cpus: { total: 64 },
		defaults: { time: { set: true, infinite: false, number: 120 }, memory_per_cpu: 8192 },
		maximums: { time: { set: true, infinite: false, number: 2880 }, nodes: { set: true, infinite: false, number: 1 } },
		minimums: { nodes: 1 },
		qos: { assigned: "gpu" },
		priority: { job_factor: 2, tier: 2 },
		partition: { state: ["UP"] },
		tres: { configured: "cpu=64,mem=262144M,node=1,gres/gpu=8" },
	},
	{
		name: "debug", cluster: "hpc01",
		nodes: { configured: "n[001-003]", total: 3 }, cpus: { total: 96 },
		defaults: { time: { set: true, infinite: false, number: 30 }, memory_per_cpu: 2048 },
		maximums: {
			time: { set: true, infinite: false, number: 60 },
			nodes: { set: true, infinite: false, number: 2 },
			cpus_per_node: { set: true, infinite: false, number: 16 },
		},
		minimums: { nodes: 1 },
		qos: { assigned: "debug" },
		priority: { job_factor: 1, tier: 0 },
		partition: { state: ["UP"] },
		tres: { configured: "cpu=96,mem=393216M,node=3" },
	},
	{
		name: "maintenance", cluster: "hpc01",
		nodes: { configured: "n007", total: 1 }, cpus: { total: 32 },
		defaults: { time: { set: true, infinite: false, number: 60 } },
		maximums: { time: { set: true, infinite: false, number: 1440 } },
		minimums: { nodes: 1 },
		priority: { job_factor: 1, tier: 0 },
		partition: { state: ["DRAIN"] },
		tres: { configured: "cpu=32,mem=131072M,node=1" },
	},
];

// ── Reservations ──────────────────────────────

export const reservations: Reservation[] = [
	{
		name: "maintenance-2026-03-21", users: "root,sysadmin",
		flags: ["MAINT", "IGNORE_JOBS"], partition: "compute",
		node_list: "n[001-005]", node_count: 5, core_count: 80,
		start_time: { set: true, infinite: false, number: 1742601600 },
		end_time: { set: true, infinite: false, number: 1742616000 },
		tres: "cpu=160,node=5",
	},
	{
		name: "physics-priority", accounts: "physics", users: "alice,dave",
		flags: ["SPEC_NODES"], partition: "compute",
		node_list: "n[001-002]", node_count: 2, core_count: 32,
		start_time: { set: true, infinite: false, number: 1742079600 },
		end_time: { set: true, infinite: false, number: 1742169600 },
		tres: "cpu=64,node=2",
	},
	{
		name: "gpu-weekly-maintenance", users: "root",
		flags: ["MAINT", "WEEKLY"], partition: "gpu",
		node_list: "n006", node_count: 1, core_count: 32,
		start_time: { set: true, infinite: false, number: 1742256000 },
		end_time: { set: true, infinite: false, number: 1742263200 },
		tres: "cpu=64,node=1",
	},
];

// ── Accounts ──────────────────────────────────

const noLimitsMax: DbAssociationMax = {
	jobs: { running: { set: false, infinite: false, number: 0 }, submitted: { set: false, infinite: false, number: 0 }, per_wall_clock: { set: false, infinite: false, number: 0 } },
	tres_per_job: [], tres_per_hour: [], tres_per_day: [], tres_per_week: [], tres_per_minute: [],
	wall_clock: { set: false, infinite: false, number: 0 },
};

const noLimitsMin: DbAssociationMin = {
	priority_threshold: { set: false, infinite: false, number: 0 },
};

export const accounts: DbAccount[] = [
	{
		name: "root", description: "Root account", organization: "University of Science",
		coordinators: [{ name: "sysadmin", direct: true }], flags: [],
		associations: [
			{
				id: 1, cluster: "hpc01", account: "root", user: "", partition: "",
				parent_account: "", default_qos: "normal", qos: ["normal", "high", "debug", "gpu"],
				is_default: true, shares_raw: 1, priority: { set: false, infinite: false, number: 0 },
				comment: "", flags: [], max: noLimitsMax, min: noLimitsMin,
				usage: { cpu: 0, submitted_jobs: 0, elapsed_cpu_seconds: 0 },
			},
			{
				id: 11, cluster: "hpc01", account: "root", user: "sysadmin", partition: "",
				parent_account: "root", default_qos: "normal", qos: ["normal", "high", "debug", "gpu"],
				is_default: true, shares_raw: 1, priority: { set: false, infinite: false, number: 0 },
				comment: "System administrator", flags: [], max: noLimitsMax, min: noLimitsMin,
				usage: { cpu: 0, submitted_jobs: 2, elapsed_cpu_seconds: 0 },
			},
		],
	},
	{
		name: "physics", description: "Physics Department", organization: "University of Science",
		coordinators: [{ name: "alice", direct: true }], flags: [],
		associations: [
			{
				id: 2, cluster: "hpc01", account: "physics", user: "", partition: "",
				parent_account: "root", default_qos: "normal", qos: ["normal", "high"],
				is_default: false, shares_raw: 200, priority: { set: false, infinite: false, number: 0 },
				comment: "Physics Department", flags: [],
				max: {
					...noLimitsMax,
					jobs: { running: { set: true, infinite: false, number: 500 }, submitted: { set: true, infinite: false, number: 2000 }, per_wall_clock: { set: false, infinite: false, number: 0 } },
					wall_clock: { set: true, infinite: false, number: 10080 },
				},
				min: noLimitsMin,
				usage: { cpu: 1843200, submitted_jobs: 1240, elapsed_cpu_seconds: 1843200 },
			},
			{
				id: 3, cluster: "hpc01", account: "physics", user: "alice", partition: "",
				parent_account: "physics", default_qos: "normal", qos: ["normal", "high"],
				is_default: true, shares_raw: 100, priority: { set: false, infinite: false, number: 0 },
				comment: "", flags: [],
				max: {
					...noLimitsMax,
					jobs: { running: { set: true, infinite: false, number: 50 }, submitted: { set: true, infinite: false, number: 200 }, per_wall_clock: { set: false, infinite: false, number: 0 } },
					wall_clock: { set: true, infinite: false, number: 10080 },
				},
				min: noLimitsMin,
				usage: { cpu: 921600, submitted_jobs: 620, elapsed_cpu_seconds: 921600 },
			},
		],
	},
	{
		name: "biology", description: "Biology Department", organization: "University of Science",
		coordinators: [{ name: "dave", direct: true }, { name: "bob", direct: false }], flags: [],
		associations: [
			{
				id: 4, cluster: "hpc01", account: "biology", user: "", partition: "",
				parent_account: "root", default_qos: "normal", qos: ["normal", "high"],
				is_default: false, shares_raw: 150, priority: { set: false, infinite: false, number: 0 },
				comment: "Biology Department", flags: [],
				max: {
					...noLimitsMax,
					jobs: { running: { set: true, infinite: false, number: 300 }, submitted: { set: true, infinite: false, number: 1000 }, per_wall_clock: { set: false, infinite: false, number: 0 } },
					wall_clock: { set: true, infinite: false, number: 10080 },
				},
				min: noLimitsMin,
				usage: { cpu: 2764800, submitted_jobs: 890, elapsed_cpu_seconds: 2764800 },
			},
			{
				id: 5, cluster: "hpc01", account: "biology", user: "bob", partition: "",
				parent_account: "biology", default_qos: "normal", qos: ["normal"],
				is_default: true, shares_raw: 50, priority: { set: false, infinite: false, number: 0 },
				comment: "", flags: [],
				max: {
					...noLimitsMax,
					jobs: { running: { set: true, infinite: false, number: 20 }, submitted: { set: true, infinite: false, number: 100 }, per_wall_clock: { set: false, infinite: false, number: 0 } },
					wall_clock: { set: true, infinite: false, number: 2880 },
				},
				min: noLimitsMin,
				usage: { cpu: 460800, submitted_jobs: 310, elapsed_cpu_seconds: 460800 },
			},
			{
				id: 6, cluster: "hpc01", account: "biology", user: "dave", partition: "",
				parent_account: "biology", default_qos: "normal", qos: ["normal", "high"],
				is_default: true, shares_raw: 100, priority: { set: false, infinite: false, number: 0 },
				comment: "", flags: [], max: noLimitsMax, min: noLimitsMin,
				usage: { cpu: 2304000, submitted_jobs: 580, elapsed_cpu_seconds: 2304000 },
			},
		],
	},
	{
		name: "cs", description: "Computer Science", organization: "University of Science",
		coordinators: [{ name: "carol", direct: true }], flags: [],
		associations: [
			{
				id: 7, cluster: "hpc01", account: "cs", user: "", partition: "",
				parent_account: "root", default_qos: "normal", qos: ["normal", "debug"],
				is_default: false, shares_raw: 100, priority: { set: false, infinite: false, number: 0 },
				comment: "Computer Science", flags: [], max: noLimitsMax, min: noLimitsMin,
				usage: { cpu: 307200, submitted_jobs: 215, elapsed_cpu_seconds: 307200 },
			},
			{
				id: 8, cluster: "hpc01", account: "cs", user: "carol", partition: "",
				parent_account: "cs", default_qos: "debug", qos: ["normal", "debug"],
				is_default: true, shares_raw: 100, priority: { set: false, infinite: false, number: 0 },
				comment: "", flags: [],
				max: {
					...noLimitsMax,
					jobs: { running: { set: true, infinite: false, number: 10 }, submitted: { set: true, infinite: false, number: 50 }, per_wall_clock: { set: false, infinite: false, number: 0 } },
					wall_clock: { set: true, infinite: false, number: 60 },
				},
				min: noLimitsMin,
				usage: { cpu: 307200, submitted_jobs: 215, elapsed_cpu_seconds: 307200 },
			},
		],
	},
	{
		name: "earth-sci", description: "Earth Sciences", organization: "University of Science",
		coordinators: [], flags: [],
		associations: [
			{
				id: 9, cluster: "hpc01", account: "earth-sci", user: "", partition: "",
				parent_account: "root", default_qos: "normal", qos: ["normal"],
				is_default: false, shares_raw: 75, priority: { set: false, infinite: false, number: 0 },
				comment: "Earth Sciences", flags: [], max: noLimitsMax, min: noLimitsMin,
				usage: { cpu: 614400, submitted_jobs: 88, elapsed_cpu_seconds: 614400 },
			},
			{
				id: 10, cluster: "hpc01", account: "earth-sci", user: "eve", partition: "",
				parent_account: "earth-sci", default_qos: "normal", qos: ["normal"],
				is_default: true, shares_raw: 75, priority: { set: false, infinite: false, number: 0 },
				comment: "", flags: [], max: noLimitsMax, min: noLimitsMin,
				usage: { cpu: 614400, submitted_jobs: 88, elapsed_cpu_seconds: 614400 },
			},
		],
	},
];

// ── Users ─────────────────────────────────────

export const users: DbUser[] = [
	{
		name: "alice", default_account: "physics", default_wckey: "", admin_level: "none",
		flags: [], coordinators: [{ name: "alice", direct: true }],
		associations: [accounts[1].associations[1]],
	},
	{
		name: "bob", default_account: "biology", default_wckey: "", admin_level: "none",
		flags: [], coordinators: [],
		associations: [accounts[2].associations[1]],
	},
	{
		name: "carol", default_account: "cs", default_wckey: "", admin_level: "operator",
		flags: ["operator"], coordinators: [{ name: "carol", direct: true }],
		associations: [accounts[3].associations[1]],
	},
	{
		name: "dave", default_account: "biology", default_wckey: "", admin_level: "none",
		flags: [], coordinators: [{ name: "dave", direct: true }],
		associations: [accounts[2].associations[2]],
	},
	{
		name: "eve", default_account: "earth-sci", default_wckey: "", admin_level: "none",
		flags: [], coordinators: [],
		associations: [accounts[4].associations[1]],
	},
	{
		name: "sysadmin", default_account: "root", default_wckey: "", admin_level: "administrator",
		flags: ["administrator"], coordinators: [{ name: "sysadmin", direct: true }],
		associations: [accounts[0].associations[1]],
	},
];

// ── TRES ──────────────────────────────────────

export const tres: DbTres[] = [
	{ id: 1, type: "cpu", name: "" },
	{ id: 2, type: "mem", name: "" },
	{ id: 3, type: "node", name: "" },
	{ id: 4, type: "billing", name: "" },
	{ id: 5, type: "gres", name: "gpu" },
	{ id: 6, type: "gres", name: "gpu:a100" },
	{ id: 7, type: "gres", name: "gpu:h100" },
	{ id: 8, type: "license", name: "matlab" },
	{ id: 9, type: "license", name: "gaussian" },
];

// ── Licenses ──────────────────────────────────

export interface License {
	name: string;
	total: number;
	used: number;
	free: number;
	remote: boolean;
}

export const licenses: License[] = [
	{ name: "matlab", total: 50, used: 12, free: 38, remote: true },
	{ name: "gaussian", total: 20, used: 8, free: 12, remote: true },
];

// ── Quality of Service ────────────────────────

export interface QosLimits {
	max_jobs_per_user: NoValUint32;
	max_submit_jobs_per_user: NoValUint32;
	max_wall_clock: NoValUint32;
	max_tres_per_job: string;
	max_tres_per_user: string;
	max_nodes_per_job: NoValUint32;
	min_tres_per_job: string;
}

export interface Qos {
	name: string;
	description: string;
	priority: number;
	usage_threshold: NoValUint64;
	grp_jobs: NoValUint32;
	grp_submit_jobs: NoValUint32;
	grp_tres: string;
	preempt_mode: string;
	preempt_list: string[];
	limits: QosLimits;
	flags: string[];
}

const unset32: NoValUint32 = { set: false, infinite: false, number: 0 };
const unset64: NoValUint64 = { set: false, infinite: false, number: 0 };

export const qosEntries: Qos[] = [
	{
		name: "normal", description: "Default QOS for general workloads", priority: 100,
		usage_threshold: unset64, grp_jobs: { set: true, infinite: false, number: 500 },
		grp_submit_jobs: { set: true, infinite: false, number: 2000 }, grp_tres: "cpu=480,mem=1966080M,node=15",
		preempt_mode: "off", preempt_list: [],
		limits: {
			max_jobs_per_user: { set: true, infinite: false, number: 50 },
			max_submit_jobs_per_user: { set: true, infinite: false, number: 200 },
			max_wall_clock: { set: true, infinite: false, number: 10080 },
			max_tres_per_job: "cpu=128,mem=512G,node=4",
			max_tres_per_user: "cpu=256,mem=1T",
			max_nodes_per_job: { set: true, infinite: false, number: 4 },
			min_tres_per_job: "cpu=1",
		},
		flags: [],
	},
	{
		name: "high", description: "High-priority QOS for urgent research", priority: 200,
		usage_threshold: unset64, grp_jobs: { set: true, infinite: false, number: 200 },
		grp_submit_jobs: { set: true, infinite: false, number: 500 }, grp_tres: "cpu=320,mem=1310720M,node=10",
		preempt_mode: "cluster", preempt_list: ["normal"],
		limits: {
			max_jobs_per_user: { set: true, infinite: false, number: 20 },
			max_submit_jobs_per_user: { set: true, infinite: false, number: 100 },
			max_wall_clock: { set: true, infinite: false, number: 20160 },
			max_tres_per_job: "cpu=256,mem=1T,node=8",
			max_tres_per_user: "cpu=512,mem=2T",
			max_nodes_per_job: { set: true, infinite: false, number: 8 },
			min_tres_per_job: "cpu=1",
		},
		flags: ["DenyOnLimit"],
	},
	{
		name: "debug", description: "Short interactive and testing jobs", priority: 50,
		usage_threshold: unset64, grp_jobs: { set: true, infinite: false, number: 100 },
		grp_submit_jobs: { set: true, infinite: false, number: 300 }, grp_tres: "cpu=96,mem=393216M,node=3",
		preempt_mode: "off", preempt_list: [],
		limits: {
			max_jobs_per_user: { set: true, infinite: false, number: 5 },
			max_submit_jobs_per_user: { set: true, infinite: false, number: 20 },
			max_wall_clock: { set: true, infinite: false, number: 60 },
			max_tres_per_job: "cpu=16,mem=64G,node=2",
			max_tres_per_user: "cpu=32,mem=128G",
			max_nodes_per_job: { set: true, infinite: false, number: 2 },
			min_tres_per_job: "cpu=1",
		},
		flags: ["NoReserve"],
	},
	{
		name: "gpu", description: "GPU partition workloads", priority: 150,
		usage_threshold: unset64, grp_jobs: { set: true, infinite: false, number: 50 },
		grp_submit_jobs: { set: true, infinite: false, number: 100 }, grp_tres: "cpu=64,mem=262144M,node=1,gres/gpu=8",
		preempt_mode: "off", preempt_list: [],
		limits: {
			max_jobs_per_user: { set: true, infinite: false, number: 10 },
			max_submit_jobs_per_user: { set: true, infinite: false, number: 30 },
			max_wall_clock: { set: true, infinite: false, number: 2880 },
			max_tres_per_job: "cpu=64,mem=256G,node=1,gres/gpu=8",
			max_tres_per_user: "cpu=64,mem=256G,gres/gpu=8",
			max_nodes_per_job: { set: true, infinite: false, number: 1 },
			min_tres_per_job: "cpu=1,gres/gpu=1",
		},
		flags: ["RequiresReservation"],
	},
];

// ── Workload Characterization Keys ────────────

export interface WcKey {
	name: string;
	user: string;
	cluster: string;
	accounting: {
		submitted_jobs: number;
		elapsed_cpu_seconds: number;
	};
}

export const wckeys: WcKey[] = [
	{ name: "md-research", user: "alice", cluster: "hpc01", accounting: { submitted_jobs: 312, elapsed_cpu_seconds: 576000 } },
	{ name: "md-research", user: "dave", cluster: "hpc01", accounting: { submitted_jobs: 85, elapsed_cpu_seconds: 144000 } },
	{ name: "genomics-pipeline", user: "dave", cluster: "hpc01", accounting: { submitted_jobs: 420, elapsed_cpu_seconds: 1728000 } },
	{ name: "genomics-pipeline", user: "bob", cluster: "hpc01", accounting: { submitted_jobs: 210, elapsed_cpu_seconds: 345600 } },
	{ name: "protein-analysis", user: "bob", cluster: "hpc01", accounting: { submitted_jobs: 100, elapsed_cpu_seconds: 115200 } },
	{ name: "ml-training", user: "carol", cluster: "hpc01", accounting: { submitted_jobs: 180, elapsed_cpu_seconds: 259200 } },
	{ name: "climate-sim", user: "eve", cluster: "hpc01", accounting: { submitted_jobs: 88, elapsed_cpu_seconds: 614400 } },
	{ name: "grant-2024-PHY-042", user: "alice", cluster: "hpc01", accounting: { submitted_jobs: 308, elapsed_cpu_seconds: 345600 } },
	{ name: "grant-2024-BIO-001", user: "dave", cluster: "hpc01", accounting: { submitted_jobs: 75, elapsed_cpu_seconds: 432000 } },
];

// ── Associations (flattened) ──────────────────

export const associations: DbAssociation[] = accounts.flatMap((a) => a.associations);

// ── Helpers ───────────────────────────────────

export function formatEpoch(ts: NoValUint64 | undefined): string {
	if (!ts || !ts.set) return "—";
	return new Date(ts.number * 1000).toLocaleString();
}

export function formatMinutes(val: NoValUint32 | undefined): string {
	if (!val || !val.set) return "—";
	if (val.infinite) return "∞";
	const mins = val.number;
	if (mins < 60) return `${mins}m`;
	const h = Math.floor(mins / 60);
	const m = mins % 60;
	if (m === 0) return `${h}h`;
	return `${h}h ${m}m`;
}

export function formatMemoryMB(mb: number): string {
	if (mb >= 1048576) return `${(mb / 1048576).toFixed(1)} TB`;
	if (mb >= 1024) return `${(mb / 1024).toFixed(0)} GB`;
	return `${mb} MB`;
}

export function formatNoVal(val: NoValUint32 | NoValUint64 | undefined): string {
	if (!val || !val.set) return "—";
	if (val.infinite) return "∞";
	return val.number.toLocaleString();
}

export function formatCpuSeconds(seconds: number): string {
	const hours = seconds / 3600;
	if (hours >= 1000) return `${(hours / 1000).toFixed(1)}k hrs`;
	return `${hours.toFixed(0)} hrs`;
}
