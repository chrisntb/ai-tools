export type SlurmNumberField = {
	set: boolean;
	infinite: boolean;
	number: number;
};

export type SlurmNode = {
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
	boot_time?: SlurmNumberField;
	last_busy?: SlurmNumberField;
	slurmd_start_time?: SlurmNumberField;
	version?: string;
};

export type SlurmJob = {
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
	submit_time?: SlurmNumberField;
	start_time?: SlurmNumberField;
	end_time?: SlurmNumberField;
	time_limit?: SlurmNumberField;
	cpus?: SlurmNumberField;
	node_count?: SlurmNumberField;
	tasks?: SlurmNumberField;
	nodes?: string;
	batch_host?: string;
	command?: string;
	current_working_directory?: string;
	standard_output?: string;
	standard_error?: string;
	priority?: SlurmNumberField;
	dependency?: string;
	tres_req_str?: string;
	tres_alloc_str?: string;
	memory_per_cpu?: SlurmNumberField;
	memory_per_node?: SlurmNumberField;
	flags?: string[];
	requeue?: boolean;
	hold?: boolean;
	batch_flag?: boolean;
	comment?: string;
	restart_cnt?: number;
	resv_name?: string;
};

export type SlurmPartition = {
	name: string;
	cluster?: string;
	nodes?: {
		configured?: string;
		total?: number;
	};
	cpus?: {
		total?: number;
	};
	defaults?: {
		memory_per_cpu?: number;
		time?: SlurmNumberField;
	};
	maximums?: {
		nodes?: SlurmNumberField;
		time?: SlurmNumberField;
		cpus_per_node?: SlurmNumberField;
	};
	minimums?: {
		nodes?: number;
	};
	qos?: {
		allowed?: string;
		deny?: string;
		assigned?: string;
	};
	tres?: {
		configured?: string;
	};
	priority?: {
		job_factor?: number;
		tier?: number;
	};
	partition?: {
		state?: string[];
	};
};

export type SlurmReservation = {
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
	start_time?: SlurmNumberField;
	end_time?: SlurmNumberField;
	tres?: string;
};

export type SlurmCoordinator = {
	name: string;
	direct: boolean;
};

export type SlurmTres = {
	id?: number;
	type?: string;
	name?: string;
	count?: number;
};

export type SlurmAssociation = {
	id: number;
	cluster: string;
	account: string;
	user: string;
	partition?: string;
	parent_account?: string;
	default_qos?: string;
	qos?: string[];
	is_default?: boolean;
	shares_raw?: number;
	priority?: SlurmNumberField;
	comment?: string;
	flags?: string[];
	max?: {
		jobs?: {
			running?: SlurmNumberField;
			submitted?: SlurmNumberField;
			per_wall_clock?: SlurmNumberField;
		};
		tres_per_job?: SlurmTres[];
		wall_clock?: SlurmNumberField;
	};
	min?: {
		priority_threshold?: SlurmNumberField;
	};
	usage?: {
		raw_usage?: number;
		normalized_priority?: number;
		level_shares?: number;
	};
};

export type SlurmAccount = {
	name: string;
	description?: string;
	organization?: string;
	coordinators?: SlurmCoordinator[];
	associations?: SlurmAssociation[];
	flags?: string[];
};

export type SlurmUser = {
	name: string;
	default_account?: string;
	default_wckey?: string;
	admin_level?: string;
	associations?: SlurmAssociation[];
	coordinators?: SlurmCoordinator[];
	flags?: string[];
};

const value = (number: number, options?: Partial<SlurmNumberField>): SlurmNumberField => ({
	set: true,
	infinite: false,
	number,
	...options
});

export const cluster = {
	name: "hpc01",
	apiVersion: "Slurm REST API 0.0.44",
	controllerVersion: "23.11.4",
	lastSync: "2026-04-06T11:24:00Z"
};

export const nodes: SlurmNode[] = [
	{
		name: "n001",
		address: "10.0.1.1",
		hostname: "n001",
		architecture: "x86_64",
		operating_system: "Linux 5.15.0",
		state: ["ALLOCATED"],
		cores: 16,
		cpus: 32,
		effective_cpus: 32,
		sockets: 2,
		threads: 2,
		real_memory: 131072,
		alloc_memory: 98304,
		alloc_cpus: 28,
		alloc_idle_cpus: 4,
		cpu_load: 88,
		temporary_disk: 204800,
		weight: 1,
		gres: "gpu:a100:4",
		gres_used: "gpu:a100:4(IDX:0-3)",
		features: ["avx512", "infiniband", "liquid-cooled"],
		active_features: ["avx512", "infiniband"],
		partitions: ["compute", "gpu"],
		boot_time: value(1764806400),
		last_busy: value(1775455080),
		slurmd_start_time: value(1764806400),
		version: "23.11.4"
	},
	{
		name: "n002",
		address: "10.0.1.2",
		hostname: "n002",
		architecture: "x86_64",
		operating_system: "Linux 5.15.0",
		state: ["MIXED"],
		cores: 16,
		cpus: 32,
		effective_cpus: 32,
		sockets: 2,
		threads: 2,
		real_memory: 131072,
		alloc_memory: 65536,
		alloc_cpus: 18,
		alloc_idle_cpus: 14,
		cpu_load: 57,
		temporary_disk: 204800,
		weight: 1,
		features: ["avx512", "infiniband"],
		active_features: ["avx512", "infiniband"],
		partitions: ["compute"],
		boot_time: value(1764806400),
		last_busy: value(1775454960),
		slurmd_start_time: value(1764806400),
		version: "23.11.4"
	},
	{
		name: "n003",
		address: "10.0.1.3",
		hostname: "n003",
		architecture: "x86_64",
		operating_system: "Linux 5.15.0",
		state: ["IDLE"],
		cores: 16,
		cpus: 32,
		effective_cpus: 32,
		sockets: 2,
		threads: 2,
		real_memory: 131072,
		alloc_memory: 0,
		alloc_cpus: 0,
		alloc_idle_cpus: 32,
		cpu_load: 9,
		temporary_disk: 204800,
		weight: 1,
		features: ["avx512", "high-mem"],
		active_features: ["avx512"],
		partitions: ["compute", "debug"],
		boot_time: value(1764806400),
		last_busy: value(1775451000),
		slurmd_start_time: value(1764806400),
		version: "23.11.4"
	},
	{
		name: "n004",
		address: "10.0.1.4",
		hostname: "n004",
		architecture: "x86_64",
		operating_system: "Linux 5.15.0",
		state: ["DRAINING"],
		reason: "Kernel patch rollout",
		reason_set_by_user: "sysadmin",
		cores: 16,
		cpus: 32,
		effective_cpus: 32,
		sockets: 2,
		threads: 2,
		real_memory: 131072,
		alloc_memory: 49152,
		alloc_cpus: 12,
		alloc_idle_cpus: 20,
		cpu_load: 31,
		temporary_disk: 204800,
		weight: 1,
		features: ["avx512", "infiniband"],
		active_features: ["avx512"],
		partitions: ["compute"],
		boot_time: value(1764806400),
		last_busy: value(1775452200),
		slurmd_start_time: value(1764806400),
		version: "23.11.4"
	},
	{
		name: "n005",
		address: "10.0.1.5",
		hostname: "n005",
		architecture: "x86_64",
		operating_system: "Linux 5.15.0",
		state: ["DOWN"],
		reason: "Out-of-band controller unreachable",
		reason_set_by_user: "monitoring",
		cores: 16,
		cpus: 32,
		effective_cpus: 0,
		sockets: 2,
		threads: 2,
		real_memory: 131072,
		alloc_memory: 0,
		alloc_cpus: 0,
		alloc_idle_cpus: 0,
		cpu_load: 0,
		temporary_disk: 204800,
		weight: 1,
		features: ["avx512"],
		active_features: [],
		partitions: ["compute"],
		boot_time: value(1764201600),
		last_busy: value(1775400000),
		slurmd_start_time: value(1764201600),
		version: "23.11.3"
	},
	{
		name: "n006",
		address: "10.0.1.6",
		hostname: "n006",
		architecture: "x86_64",
		operating_system: "Linux 5.15.0",
		state: ["ALLOCATED"],
		cores: 32,
		cpus: 64,
		effective_cpus: 64,
		sockets: 2,
		threads: 2,
		real_memory: 262144,
		alloc_memory: 212992,
		alloc_cpus: 60,
		alloc_idle_cpus: 4,
		cpu_load: 93,
		temporary_disk: 409600,
		weight: 2,
		gres: "gpu:h100:8",
		gres_used: "gpu:h100:8(IDX:0-7)",
		features: ["gpu", "nvlink", "infiniband"],
		active_features: ["gpu", "nvlink", "infiniband"],
		partitions: ["gpu"],
		boot_time: value(1764806400),
		last_busy: value(1775455140),
		slurmd_start_time: value(1764806400),
		version: "23.11.4"
	}
];

export const jobs: SlurmJob[] = [
	{
		job_id: 100421,
		name: "md-simulation",
		account: "physics",
		cluster: "hpc01",
		partition: "compute",
		qos: "normal",
		user_name: "alice",
		group_name: "physics",
		job_state: ["RUNNING"],
		submit_time: value(1775448000),
		start_time: value(1775450400),
		end_time: value(0, { set: false }),
		time_limit: value(240),
		cpus: value(32),
		node_count: value(1),
		tasks: value(32),
		nodes: "n001",
		batch_host: "n001",
		command: "/home/alice/jobs/md_run.sh",
		current_working_directory: "/scratch/alice/md-sim-001",
		standard_output: "/scratch/alice/md-sim-001/slurm-%j.out",
		standard_error: "/scratch/alice/md-sim-001/slurm-%j.err",
		priority: value(4872),
		tres_req_str: "cpu=32,mem=128G,node=1",
		tres_alloc_str: "cpu=32,mem=128G,node=1",
		batch_flag: true,
		comment: "Nightly molecular dynamics run",
		restart_cnt: 0
	},
	{
		job_id: 100422,
		name: "beamforming-train",
		account: "signal",
		cluster: "hpc01",
		partition: "gpu",
		qos: "high",
		user_name: "dave",
		group_name: "signal",
		job_state: ["RUNNING"],
		submit_time: value(1775446200),
		start_time: value(1775449800),
		end_time: value(0, { set: false }),
		time_limit: value(720),
		cpus: value(64),
		node_count: value(1),
		tasks: value(8),
		nodes: "n006",
		batch_host: "n006",
		command: "/home/dave/train.sh",
		current_working_directory: "/scratch/dave/beamformer-v3",
		priority: value(9250),
		tres_req_str: "cpu=64,mem=240G,node=1,gres/gpu=8",
		tres_alloc_str: "cpu=64,mem=240G,node=1,gres/gpu=8",
		flags: ["GRES_ENFORCE_BIND"]
	},
	{
		job_id: 100423,
		name: "genome-assembly",
		account: "bio",
		cluster: "hpc01",
		partition: "compute",
		qos: "normal",
		user_name: "carol",
		group_name: "bio",
		job_state: ["PENDING"],
		state_reason: "Resources",
		submit_time: value(1775452500),
		start_time: value(0, { set: false }),
		end_time: value(0, { set: false }),
		time_limit: value(1440),
		cpus: value(64),
		node_count: value(2),
		tasks: value(64),
		priority: value(5120),
		tres_req_str: "cpu=64,mem=256G,node=2",
		comment: "Queued behind maintenance drain window"
	},
	{
		job_id: 100424,
		name: "cfd-debug",
		account: "engineering",
		cluster: "hpc01",
		partition: "debug",
		qos: "debug",
		user_name: "erin",
		group_name: "engineering",
		job_state: ["RUNNING"],
		submit_time: value(1775454300),
		start_time: value(1775454600),
		end_time: value(0, { set: false }),
		time_limit: value(30),
		cpus: value(8),
		node_count: value(1),
		tasks: value(8),
		nodes: "n003",
		priority: value(2200),
		tres_req_str: "cpu=8,mem=16G,node=1"
	},
	{
		job_id: 100425,
		name: "render-batch",
		account: "media",
		cluster: "hpc01",
		partition: "compute",
		qos: "normal",
		user_name: "frank",
		group_name: "media",
		job_state: ["FAILED"],
		state_reason: "Node failure",
		submit_time: value(1775433600),
		start_time: value(1775437200),
		end_time: value(1775440800),
		time_limit: value(180),
		cpus: value(24),
		node_count: value(1),
		tasks: value(24),
		nodes: "n005",
		priority: value(1800),
		tres_req_str: "cpu=24,mem=96G,node=1",
		comment: "Auto-restart disabled pending hardware review",
		restart_cnt: 1
	},
	{
		job_id: 100426,
		name: "array-postproc",
		account: "physics",
		cluster: "hpc01",
		partition: "compute",
		qos: "normal",
		user_name: "alice",
		group_name: "physics",
		job_state: ["PENDING"],
		state_reason: "Dependency",
		submit_time: value(1775454960),
		start_time: value(0, { set: false }),
		end_time: value(0, { set: false }),
		time_limit: value(90),
		cpus: value(12),
		node_count: value(1),
		tasks: value(12),
		dependency: "afterok:100421",
		priority: value(3200),
		tres_req_str: "cpu=12,mem=48G,node=1"
	}
];

export const partitions: SlurmPartition[] = [
	{
		name: "compute",
		cluster: "hpc01",
		nodes: { configured: "n[001-005]", total: 5 },
		cpus: { total: 160 },
		defaults: { time: value(240), memory_per_cpu: 4096 },
		maximums: { time: value(10080), nodes: value(5), cpus_per_node: value(32) },
		minimums: { nodes: 1 },
		qos: { assigned: "normal", allowed: "normal,high" },
		priority: { job_factor: 1, tier: 1 },
		partition: { state: ["UP"] },
		tres: { configured: "cpu=160,mem=640G,node=5" }
	},
	{
		name: "gpu",
		cluster: "hpc01",
		nodes: { configured: "n006", total: 1 },
		cpus: { total: 64 },
		defaults: { time: value(120), memory_per_cpu: 8192 },
		maximums: { time: value(2880), nodes: value(1), cpus_per_node: value(64) },
		minimums: { nodes: 1 },
		qos: { assigned: "high", allowed: "high,gpu" },
		priority: { job_factor: 4, tier: 3 },
		partition: { state: ["UP"] },
		tres: { configured: "cpu=64,mem=256G,node=1,gres/gpu=8" }
	},
	{
		name: "debug",
		cluster: "hpc01",
		nodes: { configured: "n003", total: 1 },
		cpus: { total: 32 },
		defaults: { time: value(30), memory_per_cpu: 2048 },
		maximums: { time: value(60), nodes: value(1), cpus_per_node: value(16) },
		minimums: { nodes: 1 },
		qos: { assigned: "debug", allowed: "debug" },
		priority: { job_factor: 6, tier: 5 },
		partition: { state: ["UP"] },
		tres: { configured: "cpu=32,mem=128G,node=1" }
	}
];

export const reservations: SlurmReservation[] = [
	{
		name: "maintenance-apr-07",
		users: "root,sysadmin",
		flags: ["MAINT", "IGNORE_JOBS"],
		partition: "compute",
		node_list: "n[004-005]",
		node_count: 2,
		core_count: 32,
		start_time: value(1775512800),
		end_time: value(1775520000),
		tres: "cpu=64,node=2"
	},
	{
		name: "physics-priority",
		accounts: "physics",
		users: "alice,bob",
		flags: ["SPEC_NODES"],
		partition: "compute",
		node_list: "n[001-002]",
		node_count: 2,
		core_count: 32,
		start_time: value(1775450400),
		end_time: value(1775536800),
		tres: "cpu=64,node=2"
	},
	{
		name: "gpu-weekly-maintenance",
		users: "root",
		flags: ["MAINT", "WEEKLY"],
		partition: "gpu",
		node_list: "n006",
		node_count: 1,
		core_count: 32,
		start_time: value(1775772000),
		end_time: value(1775779200),
		tres: "cpu=64,node=1"
	}
];

export const accounts: SlurmAccount[] = [
	{
		name: "physics",
		description: "Computational physics faculty and lab workloads",
		organization: "University of Science",
		coordinators: [{ name: "alice", direct: true }],
		flags: [],
		associations: [
			{
				id: 3,
				cluster: "hpc01",
				account: "physics",
				user: "alice",
				parent_account: "root",
				default_qos: "normal",
				qos: ["normal", "high"],
				is_default: true,
				shares_raw: 100,
				priority: value(0, { set: false }),
				max: {
					jobs: {
						running: value(50),
						submitted: value(200)
					},
					wall_clock: value(10080)
				},
				usage: {
					raw_usage: 72,
					normalized_priority: 0.82,
					level_shares: 0.21
				}
			}
		]
	},
	{
		name: "signal",
		description: "GPU-heavy signal processing and model training",
		organization: "University of Science",
		coordinators: [{ name: "dave", direct: true }],
		flags: ["priority-review"],
		associations: [
			{
				id: 4,
				cluster: "hpc01",
				account: "signal",
				user: "dave",
				parent_account: "root",
				default_qos: "high",
				qos: ["high", "gpu"],
				is_default: true,
				shares_raw: 140,
				priority: value(0, { set: false }),
				max: {
					jobs: {
						running: value(20),
						submitted: value(80)
					},
					wall_clock: value(4320)
				},
				usage: {
					raw_usage: 91,
					normalized_priority: 0.95,
					level_shares: 0.3
				}
			}
		]
	},
	{
		name: "bio",
		description: "Bioinformatics pipelines and de novo assembly",
		organization: "Genome Center",
		coordinators: [{ name: "carol", direct: true }],
		flags: [],
		associations: [
			{
				id: 5,
				cluster: "hpc01",
				account: "bio",
				user: "carol",
				parent_account: "root",
				default_qos: "normal",
				qos: ["normal"],
				is_default: true,
				shares_raw: 80,
				priority: value(0, { set: false }),
				max: {
					jobs: {
						running: value(30),
						submitted: value(120)
					},
					wall_clock: value(10080)
				},
				usage: {
					raw_usage: 54,
					normalized_priority: 0.64,
					level_shares: 0.18
				}
			}
		]
	},
	{
		name: "engineering",
		description: "Short-cycle design and debugging runs",
		organization: "Advanced Manufacturing Lab",
		coordinators: [{ name: "erin", direct: true }],
		flags: ["debug-first"],
		associations: [
			{
				id: 6,
				cluster: "hpc01",
				account: "engineering",
				user: "erin",
				parent_account: "root",
				default_qos: "debug",
				qos: ["debug", "normal"],
				is_default: true,
				shares_raw: 40,
				priority: value(0, { set: false }),
				max: {
					jobs: {
						running: value(10),
						submitted: value(40)
					},
					wall_clock: value(1440)
				},
				usage: {
					raw_usage: 22,
					normalized_priority: 0.41,
					level_shares: 0.08
				}
			}
		]
	}
];

export const users: SlurmUser[] = [
	{
		name: "alice",
		default_account: "physics",
		admin_level: "none",
		flags: [],
		coordinators: [{ name: "alice", direct: true }],
		associations: accounts[0].associations
	},
	{
		name: "dave",
		default_account: "signal",
		admin_level: "operator",
		flags: ["gpu-approver"],
		coordinators: [{ name: "dave", direct: true }],
		associations: accounts[1].associations
	},
	{
		name: "carol",
		default_account: "bio",
		admin_level: "none",
		flags: [],
		coordinators: [{ name: "carol", direct: true }],
		associations: accounts[2].associations
	},
	{
		name: "erin",
		default_account: "engineering",
		admin_level: "none",
		flags: ["debug-qos"],
		coordinators: [{ name: "erin", direct: true }],
		associations: accounts[3].associations
	},
	{
		name: "sysadmin",
		default_account: "root",
		admin_level: "administrator",
		flags: ["cluster-admin"],
		coordinators: [{ name: "sysadmin", direct: true }],
		associations: []
	}
];

export const tres: SlurmTres[] = [
	{ id: 1, type: "cpu", name: "", count: 224 },
	{ id: 2, type: "mem", name: "", count: 917504 },
	{ id: 3, type: "node", name: "", count: 6 },
	{ id: 5, type: "gres", name: "gpu", count: 12 },
	{ id: 6, type: "gres", name: "gpu:a100", count: 4 },
	{ id: 7, type: "gres", name: "gpu:h100", count: 8 },
	{ id: 8, type: "license", name: "matlab", count: 25 }
];

const totalCpus = nodes.reduce((sum, node) => sum + node.cpus, 0);
const allocatedCpus = nodes.reduce((sum, node) => sum + node.alloc_cpus, 0);
const totalMemory = nodes.reduce((sum, node) => sum + node.real_memory, 0);
const allocatedMemory = nodes.reduce((sum, node) => sum + node.alloc_memory, 0);
const runningJobs = jobs.filter((job) => job.job_state.includes("RUNNING")).length;
const pendingJobs = jobs.filter((job) => job.job_state.includes("PENDING")).length;
const flaggedNodes = nodes.filter((node) =>
	node.state.some((state) => ["DOWN", "DRAINING", "DRAINED", "UNKNOWN"].includes(state))
).length;

export const dashboard = {
	totalCpus,
	allocatedCpus,
	totalMemory,
	allocatedMemory,
	runningJobs,
	pendingJobs,
	flaggedNodes,
	totalGpu: tres
		.filter((entry) => entry.type === "gres" && entry.name?.startsWith("gpu"))
		.reduce((sum, entry) => sum + (entry.count ?? 0), 0),
	activeReservations: reservations.length
};
