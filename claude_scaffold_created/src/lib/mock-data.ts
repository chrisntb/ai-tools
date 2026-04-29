import type { Node, Job, Partition, Reservation, DbAccount, DbUser, WCKey, DbTres, License, QOS, NoVal } from './types';

function ts(epoch: number): NoVal {
	return { set: true, infinite: false, number: epoch };
}

function nv(num: number): NoVal {
	return { set: num > 0, infinite: false, number: num };
}

const NV_UNSET: NoVal = { set: false, infinite: false, number: 0 };

export const nodes: Node[] = [
	{
		name: 'n001',
		address: '10.0.1.1',
		hostname: 'n001',
		architecture: 'x86_64',
		operating_system: 'Linux 5.15.0',
		state: ['ALLOCATED'],
		cores: 16,
		cpus: 32,
		effective_cpus: 32,
		sockets: 2,
		threads: 2,
		real_memory: 131072,
		alloc_memory: 65536,
		alloc_cpus: 24,
		alloc_idle_cpus: 8,
		cpu_load: 78,
		temporary_disk: 204800,
		weight: 1,
		gres: '',
		gres_used: '',
		features: ['avx512', 'infiniband'],
		active_features: ['avx512', 'infiniband'],
		partitions: ['compute', 'debug'],
		boot_time: ts(1711000000),
		slurmd_start_time: ts(1711000100),
		version: '23.11.4'
	},
	{
		name: 'n002',
		address: '10.0.1.2',
		hostname: 'n002',
		architecture: 'x86_64',
		operating_system: 'Linux 5.15.0',
		state: ['ALLOCATED'],
		cores: 16,
		cpus: 32,
		effective_cpus: 32,
		sockets: 2,
		threads: 2,
		real_memory: 131072,
		alloc_memory: 131072,
		alloc_cpus: 32,
		alloc_idle_cpus: 0,
		cpu_load: 95,
		temporary_disk: 204800,
		weight: 1,
		gres: '',
		gres_used: '',
		features: ['avx512', 'infiniband'],
		active_features: ['avx512', 'infiniband'],
		partitions: ['compute'],
		boot_time: ts(1711000000),
		slurmd_start_time: ts(1711000100),
		version: '23.11.4'
	},
	{
		name: 'n003',
		address: '10.0.1.3',
		hostname: 'n003',
		architecture: 'x86_64',
		operating_system: 'Linux 5.15.0',
		state: ['IDLE'],
		cores: 16,
		cpus: 32,
		effective_cpus: 32,
		sockets: 2,
		threads: 2,
		real_memory: 131072,
		alloc_memory: 0,
		alloc_cpus: 0,
		alloc_idle_cpus: 32,
		cpu_load: 2,
		temporary_disk: 204800,
		weight: 1,
		gres: '',
		gres_used: '',
		features: ['avx512', 'infiniband'],
		active_features: ['avx512', 'infiniband'],
		partitions: ['compute', 'debug'],
		boot_time: ts(1711000000),
		slurmd_start_time: ts(1711000100),
		version: '23.11.4'
	},
	{
		name: 'n004',
		address: '10.0.1.4',
		hostname: 'n004',
		architecture: 'x86_64',
		operating_system: 'Linux 5.15.0',
		state: ['MIXED'],
		cores: 16,
		cpus: 32,
		effective_cpus: 32,
		sockets: 2,
		threads: 2,
		real_memory: 131072,
		alloc_memory: 98304,
		alloc_cpus: 16,
		alloc_idle_cpus: 16,
		cpu_load: 52,
		temporary_disk: 204800,
		weight: 1,
		gres: '',
		gres_used: '',
		features: ['avx512', 'infiniband'],
		active_features: ['avx512', 'infiniband'],
		partitions: ['compute'],
		boot_time: ts(1711000000),
		slurmd_start_time: ts(1711000100),
		version: '23.11.4'
	},
	{
		name: 'n005',
		address: '10.0.1.5',
		hostname: 'n005',
		architecture: 'x86_64',
		operating_system: 'Linux 5.15.0',
		state: ['DRAINING'],
		reason: 'Scheduled maintenance',
		reason_set_by_user: 'sysadmin',
		cores: 16,
		cpus: 32,
		effective_cpus: 32,
		sockets: 2,
		threads: 2,
		real_memory: 131072,
		alloc_memory: 32768,
		alloc_cpus: 8,
		alloc_idle_cpus: 24,
		cpu_load: 25,
		temporary_disk: 204800,
		weight: 1,
		gres: '',
		gres_used: '',
		features: ['avx512', 'infiniband'],
		active_features: ['avx512', 'infiniband'],
		partitions: ['compute'],
		boot_time: ts(1711000000),
		slurmd_start_time: ts(1711000100),
		version: '23.11.4'
	},
	{
		name: 'n006',
		address: '10.0.1.6',
		hostname: 'n006',
		architecture: 'x86_64',
		operating_system: 'Linux 5.15.0',
		state: ['DOWN'],
		reason: 'Hardware failure',
		reason_set_by_user: 'sysadmin',
		cores: 16,
		cpus: 32,
		effective_cpus: 32,
		sockets: 2,
		threads: 2,
		real_memory: 131072,
		alloc_memory: 0,
		alloc_cpus: 0,
		alloc_idle_cpus: 0,
		cpu_load: 0,
		temporary_disk: 204800,
		weight: 1,
		gres: '',
		gres_used: '',
		features: ['avx512', 'infiniband'],
		active_features: ['avx512', 'infiniband'],
		partitions: ['compute'],
		boot_time: ts(1711000000),
		slurmd_start_time: ts(1711000100),
		version: '23.11.4'
	},
	{
		name: 'gpu01',
		address: '10.0.2.1',
		hostname: 'gpu01',
		architecture: 'x86_64',
		operating_system: 'Linux 5.15.0',
		state: ['ALLOCATED'],
		cores: 32,
		cpus: 64,
		effective_cpus: 64,
		sockets: 2,
		threads: 2,
		real_memory: 524288,
		alloc_memory: 524288,
		alloc_cpus: 64,
		alloc_idle_cpus: 0,
		cpu_load: 88,
		temporary_disk: 1048576,
		weight: 1,
		gres: 'gpu:a100:4',
		gres_used: 'gpu:a100:4(IDX:0-3)',
		features: ['avx512', 'infiniband', 'a100'],
		active_features: ['avx512', 'infiniband', 'a100'],
		partitions: ['gpu'],
		boot_time: ts(1711000000),
		slurmd_start_time: ts(1711000100),
		version: '23.11.4'
	}
];

export const jobs: Job[] = [
	{
		job_id: 100421,
		name: 'md-simulation',
		account: 'physics',
		cluster: 'hpc01',
		partition: 'compute',
		qos: 'normal',
		user_name: 'alice',
		group_name: 'physics',
		job_state: ['RUNNING'],
		submit_time: ts(1711900000),
		start_time: ts(1711900060),
		time_limit: { set: true, infinite: false, number: 1440 },
		cpus: { set: true, infinite: false, number: 32 },
		node_count: { set: true, infinite: false, number: 1 },
		nodes: 'n002',
		batch_host: 'n002',
		command: '/home/alice/jobs/md_run.sh',
		current_working_directory: '/scratch/alice/md-sim-001',
		standard_output: '/scratch/alice/md-sim-001/slurm-%j.out',
		standard_error: '/scratch/alice/md-sim-001/slurm-%j.err',
		priority: { set: true, infinite: false, number: 4872 },
		tres_req_str: 'cpu=32,mem=128G,node=1',
		tres_alloc_str: 'cpu=32,mem=128G,node=1',
		batch_flag: true,
		requeue: true
	},
	{
		job_id: 100422,
		name: 'genome-align',
		account: 'biology',
		cluster: 'hpc01',
		partition: 'compute',
		qos: 'normal',
		user_name: 'bob',
		group_name: 'biology',
		job_state: ['RUNNING'],
		submit_time: ts(1711890000),
		start_time: ts(1711890120),
		time_limit: { set: true, infinite: false, number: 720 },
		cpus: { set: true, infinite: false, number: 16 },
		node_count: { set: true, infinite: false, number: 1 },
		nodes: 'n004',
		batch_host: 'n004',
		command: '/home/bob/jobs/align.sh',
		current_working_directory: '/scratch/bob/genome-001',
		priority: { set: true, infinite: false, number: 4500 },
		tres_req_str: 'cpu=16,mem=64G,node=1',
		tres_alloc_str: 'cpu=16,mem=64G,node=1',
		batch_flag: true,
		requeue: false
	},
	{
		job_id: 100423,
		name: 'train-llm-v2',
		account: 'cs-research',
		cluster: 'hpc01',
		partition: 'gpu',
		qos: 'normal',
		user_name: 'charlie',
		group_name: 'cs-research',
		job_state: ['RUNNING'],
		submit_time: ts(1711880000),
		start_time: ts(1711880300),
		time_limit: { set: true, infinite: false, number: 4320 },
		cpus: { set: true, infinite: false, number: 64 },
		node_count: { set: true, infinite: false, number: 1 },
		nodes: 'gpu01',
		batch_host: 'gpu01',
		command: '/home/charlie/ml/train.sh',
		current_working_directory: '/scratch/charlie/llm-training',
		priority: { set: true, infinite: false, number: 5100 },
		tres_req_str: 'cpu=64,mem=512G,node=1,gres/gpu=4',
		tres_alloc_str: 'cpu=64,mem=512G,node=1,gres/gpu=4',
		batch_flag: true,
		requeue: false
	},
	{
		job_id: 100424,
		name: 'cfd-analysis',
		account: 'engineering',
		cluster: 'hpc01',
		partition: 'compute',
		qos: 'normal',
		user_name: 'diana',
		group_name: 'engineering',
		job_state: ['PENDING'],
		state_reason: 'Resources',
		submit_time: ts(1711910000),
		time_limit: { set: true, infinite: false, number: 2880 },
		cpus: { set: true, infinite: false, number: 64 },
		node_count: { set: true, infinite: false, number: 2 },
		priority: { set: true, infinite: false, number: 4200 },
		tres_req_str: 'cpu=64,mem=256G,node=2',
		batch_flag: true,
		requeue: true
	},
	{
		job_id: 100425,
		name: 'postprocess',
		account: 'physics',
		cluster: 'hpc01',
		partition: 'compute',
		qos: 'normal',
		user_name: 'alice',
		group_name: 'physics',
		job_state: ['PENDING'],
		state_reason: 'Dependency',
		dependency: 'afterok:100421',
		submit_time: ts(1711900100),
		time_limit: { set: true, infinite: false, number: 120 },
		cpus: { set: true, infinite: false, number: 8 },
		node_count: { set: true, infinite: false, number: 1 },
		priority: { set: true, infinite: false, number: 4870 },
		tres_req_str: 'cpu=8,mem=32G,node=1',
		batch_flag: true,
		requeue: true
	},
	{
		job_id: 100418,
		name: 'climate-model',
		account: 'earth-sci',
		cluster: 'hpc01',
		partition: 'compute',
		qos: 'normal',
		user_name: 'eve',
		group_name: 'earth-sci',
		job_state: ['COMPLETED'],
		submit_time: ts(1711800000),
		start_time: ts(1711800060),
		end_time: ts(1711886400),
		time_limit: { set: true, infinite: false, number: 1440 },
		cpus: { set: true, infinite: false, number: 32 },
		node_count: { set: true, infinite: false, number: 1 },
		nodes: 'n001',
		batch_host: 'n001',
		priority: { set: true, infinite: false, number: 4600 },
		tres_req_str: 'cpu=32,mem=128G,node=1',
		tres_alloc_str: 'cpu=32,mem=128G,node=1',
		batch_flag: true,
		requeue: false,
		exit_code: { status: ['SUCCESS'], return_code: { set: true, infinite: false, number: 0 } }
	},
	{
		job_id: 100415,
		name: 'failed-compile',
		account: 'cs-research',
		cluster: 'hpc01',
		partition: 'debug',
		qos: 'normal',
		user_name: 'frank',
		group_name: 'cs-research',
		job_state: ['FAILED'],
		submit_time: ts(1711780000),
		start_time: ts(1711780020),
		end_time: ts(1711780200),
		time_limit: { set: true, infinite: false, number: 30 },
		cpus: { set: true, infinite: false, number: 4 },
		node_count: { set: true, infinite: false, number: 1 },
		nodes: 'n003',
		batch_host: 'n003',
		priority: { set: true, infinite: false, number: 3000 },
		tres_req_str: 'cpu=4,mem=8G,node=1',
		tres_alloc_str: 'cpu=4,mem=8G,node=1',
		batch_flag: true,
		requeue: false,
		exit_code: { status: ['ERROR'], return_code: { set: true, infinite: false, number: 1 } }
	},
	{
		job_id: 100410,
		name: 'data-pipeline',
		account: 'biology',
		cluster: 'hpc01',
		partition: 'compute',
		qos: 'normal',
		user_name: 'bob',
		group_name: 'biology',
		job_state: ['CANCELLED'],
		submit_time: ts(1711750000),
		start_time: ts(1711750060),
		end_time: ts(1711760000),
		time_limit: { set: true, infinite: false, number: 480 },
		cpus: { set: true, infinite: false, number: 16 },
		node_count: { set: true, infinite: false, number: 1 },
		nodes: 'n003',
		batch_host: 'n003',
		priority: { set: true, infinite: false, number: 4100 },
		tres_req_str: 'cpu=16,mem=64G,node=1',
		tres_alloc_str: 'cpu=16,mem=64G,node=1',
		batch_flag: true,
		requeue: false
	}
];

export const partitions: Partition[] = [
	{
		name: 'compute',
		cluster: 'hpc01',
		nodes: { configured: 'n[001-006]', total: 6 },
		cpus: { total: 192 },
		defaults: {
			memory_per_cpu: 4096,
			time: { set: true, infinite: false, number: 240 }
		},
		maximums: {
			time: { set: true, infinite: false, number: 10080 },
			nodes: { set: true, infinite: false, number: 6 }
		},
		minimums: { nodes: 1 },
		qos: { assigned: 'normal' },
		priority: { job_factor: 1, tier: 1 },
		partition: { state: ['UP'] },
		tres: { configured: 'cpu=192,mem=786432M,node=6' }
	},
	{
		name: 'gpu',
		cluster: 'hpc01',
		nodes: { configured: 'gpu01', total: 1 },
		cpus: { total: 64 },
		defaults: {
			memory_per_cpu: 8192,
			time: { set: true, infinite: false, number: 480 }
		},
		maximums: {
			time: { set: true, infinite: false, number: 4320 },
			nodes: { set: true, infinite: false, number: 1 }
		},
		minimums: { nodes: 1 },
		qos: { assigned: 'normal' },
		priority: { job_factor: 2, tier: 2 },
		partition: { state: ['UP'] },
		tres: { configured: 'cpu=64,mem=524288M,node=1,gres/gpu=4' }
	},
	{
		name: 'debug',
		cluster: 'hpc01',
		nodes: { configured: 'n[001,003]', total: 2 },
		cpus: { total: 64 },
		defaults: {
			memory_per_cpu: 4096,
			time: { set: true, infinite: false, number: 30 }
		},
		maximums: {
			time: { set: true, infinite: false, number: 60 },
			nodes: { set: true, infinite: false, number: 1 }
		},
		minimums: { nodes: 1 },
		qos: { assigned: 'normal' },
		priority: { job_factor: 10, tier: 10 },
		partition: { state: ['UP'] },
		tres: { configured: 'cpu=64,mem=262144M,node=2' }
	}
];

export const reservations: Reservation[] = [
	{
		name: 'maintenance-2026-03-21',
		accounts: '',
		users: 'root,sysadmin',
		flags: ['MAINT', 'IGNORE_JOBS'],
		partition: 'compute',
		node_list: 'n[001-006]',
		node_count: 6,
		core_count: 192,
		start_time: ts(1742515200),
		end_time: ts(1742544000),
		tres: 'cpu=192,node=6'
	},
	{
		name: 'cs-workshop-2026-04',
		accounts: 'cs-research',
		users: '',
		flags: ['SPEC_NODES'],
		partition: 'gpu',
		node_list: 'gpu01',
		node_count: 1,
		core_count: 64,
		start_time: ts(1743465600),
		end_time: ts(1743552000),
		tres: 'cpu=64,node=1,gres/gpu=4'
	}
];

function assoc(
	id: number,
	account: string,
	user: string,
	parentAccount: string,
	defaultQos: string,
	qos: string[],
	sharesRaw: number,
	maxRunning: number,
	maxSubmitted: number,
	maxWallClock: number,
	cpuUsage: number,
	submittedJobs: number,
	comment = ''
) {
	return {
		id,
		cluster: 'hpc01',
		account,
		user,
		partition: '',
		parent_account: parentAccount,
		default_qos: defaultQos,
		qos,
		is_default: true,
		shares_raw: sharesRaw,
		priority: NV_UNSET,
		comment,
		flags: [],
		max: {
			jobs: { running: nv(maxRunning), submitted: nv(maxSubmitted), per_wall_clock: NV_UNSET },
			wall_clock: nv(maxWallClock)
		},
		min: { priority_threshold: NV_UNSET },
		usage: { cpu: cpuUsage, submitted_jobs: submittedJobs, elapsed_cpu_seconds: cpuUsage }
	};
}

export const accounts: DbAccount[] = [
	{
		name: 'root',
		description: 'Root account',
		organization: 'University of Science',
		coordinators: [{ name: 'sysadmin', direct: true }],
		flags: [],
		associations: [
			assoc(1, 'root', '', '', 'normal', ['normal', 'high', 'debug', 'gpu'], 1, 0, 0, 0, 0, 0),
			assoc(11, 'root', 'sysadmin', 'root', 'normal', ['normal', 'high', 'debug', 'gpu'], 1, 0, 0, 0, 0, 2, 'System administrator')
		]
	},
	{
		name: 'physics',
		description: 'Physics Department',
		organization: 'University of Science',
		coordinators: [{ name: 'alice', direct: true }],
		flags: [],
		associations: [
			assoc(2, 'physics', '', 'root', 'normal', ['normal', 'high'], 200, 500, 2000, 10080, 1843200, 1240, 'Physics Department'),
			assoc(3, 'physics', 'alice', 'physics', 'normal', ['normal', 'high'], 100, 50, 200, 10080, 921600, 620),
		]
	},
	{
		name: 'biology',
		description: 'Biology Department',
		organization: 'University of Science',
		coordinators: [{ name: 'dave', direct: true }, { name: 'bob', direct: false }],
		flags: [],
		associations: [
			assoc(4, 'biology', '', 'root', 'normal', ['normal', 'high'], 150, 300, 1000, 10080, 2764800, 890, 'Biology Department'),
			assoc(5, 'biology', 'bob', 'biology', 'normal', ['normal'], 50, 20, 100, 2880, 460800, 310),
			assoc(6, 'biology', 'dave', 'biology', 'normal', ['normal', 'high'], 100, 0, 0, 0, 2304000, 580)
		]
	},
	{
		name: 'cs',
		description: 'Computer Science',
		organization: 'University of Science',
		coordinators: [{ name: 'carol', direct: true }],
		flags: [],
		associations: [
			assoc(7, 'cs', '', 'root', 'normal', ['normal', 'debug'], 100, 0, 0, 0, 307200, 215, 'Computer Science'),
			assoc(8, 'cs', 'carol', 'cs', 'debug', ['normal', 'debug'], 100, 10, 50, 60, 307200, 215)
		]
	},
	{
		name: 'earth-sci',
		description: 'Earth Sciences',
		organization: 'University of Science',
		coordinators: [],
		flags: [],
		associations: [
			assoc(9, 'earth-sci', '', 'root', 'normal', ['normal'], 75, 0, 0, 0, 614400, 88, 'Earth Sciences'),
			assoc(10, 'earth-sci', 'eve', 'earth-sci', 'normal', ['normal'], 75, 0, 0, 0, 614400, 88)
		]
	}
];

export const users: DbUser[] = [
	{
		name: 'alice',
		default_account: 'physics',
		default_wckey: '',
		admin_level: 'none',
		flags: [],
		coordinators: [{ name: 'alice', direct: true }],
		associations: [accounts[1].associations[1]]
	},
	{
		name: 'bob',
		default_account: 'biology',
		default_wckey: '',
		admin_level: 'none',
		flags: [],
		coordinators: [],
		associations: [accounts[2].associations[1]]
	},
	{
		name: 'carol',
		default_account: 'cs',
		default_wckey: '',
		admin_level: 'operator',
		flags: ['operator'],
		coordinators: [{ name: 'carol', direct: true }],
		associations: [accounts[3].associations[1]]
	},
	{
		name: 'dave',
		default_account: 'biology',
		default_wckey: '',
		admin_level: 'none',
		flags: [],
		coordinators: [{ name: 'dave', direct: true }],
		associations: [accounts[2].associations[2]]
	},
	{
		name: 'eve',
		default_account: 'earth-sci',
		default_wckey: '',
		admin_level: 'none',
		flags: [],
		coordinators: [],
		associations: [accounts[4].associations[1]]
	},
	{
		name: 'sysadmin',
		default_account: 'root',
		default_wckey: '',
		admin_level: 'administrator',
		flags: ['administrator'],
		coordinators: [{ name: 'sysadmin', direct: true }],
		associations: [accounts[0].associations[1]]
	}
];

export const wckeys: WCKey[] = [
	{ name: 'md-simulation', cluster: 'hpc01', user: 'alice', flags: [] },
	{ name: 'genome-project', cluster: 'hpc01', user: 'bob', flags: [] },
	{ name: 'genome-project', cluster: 'hpc01', user: 'dave', flags: [] },
	{ name: 'llm-training', cluster: 'hpc01', user: 'carol', flags: [] },
	{ name: 'climate-2026', cluster: 'hpc01', user: 'eve', flags: [] },
	{ name: 'default', cluster: 'hpc01', user: 'sysadmin', flags: [] },
	{ name: 'cfd-research', cluster: 'hpc01', user: 'alice', flags: [] },
	{ name: 'default', cluster: 'hpc01', user: 'alice', flags: [] },
	{ name: 'default', cluster: 'hpc01', user: 'bob', flags: [] },
	{ name: 'default', cluster: 'hpc01', user: 'carol', flags: [] }
];

export const tres: DbTres[] = [
	{ id: 1, type: 'cpu', name: '' },
	{ id: 2, type: 'mem', name: '' },
	{ id: 3, type: 'node', name: '' },
	{ id: 4, type: 'billing', name: '' },
	{ id: 5, type: 'gres', name: 'gpu' },
	{ id: 6, type: 'gres', name: 'gpu:a100' },
	{ id: 7, type: 'gres', name: 'gpu:h100' },
	{ id: 8, type: 'license', name: 'matlab' },
	{ id: 9, type: 'license', name: 'gaussian' }
];

export const licenses: License[] = [
	{ name: 'matlab', total: 50, used: 32, free: 18, remote: false },
	{ name: 'gaussian', total: 20, used: 14, free: 6, remote: false },
	{ name: 'ansys', total: 10, used: 8, free: 2, remote: true },
	{ name: 'comsol', total: 8, used: 3, free: 5, remote: true },
	{ name: 'abaqus', total: 12, used: 0, free: 12, remote: false }
];

export const qosEntries: QOS[] = [
	{
		name: 'normal',
		description: 'Default QOS for general workloads',
		priority: 100,
		flags: [],
		max_jobs_per_user: nv(50),
		max_submit_jobs_per_user: nv(500),
		max_wall_clock: nv(10080),
		max_tres_per_job: 'cpu=64,mem=256G,node=2',
		max_tres_per_user: 'cpu=128,mem=512G,node=4',
		min_tres_per_job: '',
		grp_jobs: nv(1000),
		grp_submit_jobs: nv(5000),
		grp_tres: 'cpu=192,mem=786432M,node=6',
		preempt: [],
		preempt_mode: '',
		usage_factor: 1.0,
		usage_threshold: NV_UNSET
	},
	{
		name: 'high',
		description: 'High-priority QOS for urgent jobs',
		priority: 200,
		flags: ['DenyOnLimit'],
		max_jobs_per_user: nv(10),
		max_submit_jobs_per_user: nv(20),
		max_wall_clock: nv(4320),
		max_tres_per_job: 'cpu=128,mem=512G,node=4',
		max_tres_per_user: 'cpu=256,mem=1T,node=8',
		min_tres_per_job: '',
		grp_jobs: nv(50),
		grp_submit_jobs: nv(200),
		grp_tres: 'cpu=192,mem=786432M,node=6',
		preempt: ['normal'],
		preempt_mode: 'requeue',
		usage_factor: 2.0,
		usage_threshold: NV_UNSET
	},
	{
		name: 'debug',
		description: 'Short interactive and debug jobs',
		priority: 300,
		flags: ['RequiresReservation'],
		max_jobs_per_user: nv(2),
		max_submit_jobs_per_user: nv(5),
		max_wall_clock: nv(60),
		max_tres_per_job: 'cpu=8,mem=32G,node=1',
		max_tres_per_user: 'cpu=8,mem=32G,node=1',
		min_tres_per_job: '',
		grp_jobs: nv(20),
		grp_submit_jobs: nv(50),
		grp_tres: 'cpu=64,mem=262144M,node=2',
		preempt: [],
		preempt_mode: '',
		usage_factor: 0.0,
		usage_threshold: NV_UNSET
	},
	{
		name: 'gpu',
		description: 'GPU partition access',
		priority: 150,
		flags: ['DenyOnLimit'],
		max_jobs_per_user: nv(4),
		max_submit_jobs_per_user: nv(10),
		max_wall_clock: nv(4320),
		max_tres_per_job: 'cpu=64,mem=512G,node=1,gres/gpu=4',
		max_tres_per_user: 'cpu=64,mem=512G,node=1,gres/gpu=4',
		min_tres_per_job: '',
		grp_jobs: nv(8),
		grp_submit_jobs: nv(20),
		grp_tres: 'cpu=64,mem=524288M,node=1,gres/gpu=4',
		preempt: [],
		preempt_mode: '',
		usage_factor: 3.0,
		usage_threshold: NV_UNSET
	}
];
