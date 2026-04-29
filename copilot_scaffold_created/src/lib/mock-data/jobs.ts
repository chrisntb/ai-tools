export interface Job {
  id: number;
  name: string;
  user_id: number;
  user_name: string;
  group_id: number;
  group_name: string;
  account: string;
  exit_code: number;
  exit_status: number;
  state: string;
  job_state: number;
  priority: number;
  cpus_per_task: number;
  num_tasks: number;
  num_cpus: number;
  num_nodes: number;
  min_nodes: number;
  required_nodes: string[];
  allocated_nodes: string[];
  memory_per_node: number;
  memory_per_cpu: number;
  memory_per_task: number;
  start_time: number;
  end_time: number;
  submit_time: number;
  suspend_time: number;
  nice: number;
  partition: string;
  priority_tier: number;
  resize_time: number;
}

export const mockJobs: Job[] = [
  {
    id: 1001,
    name: 'simulation_run_001',
    user_id: 1000,
    user_name: 'alice',
    group_id: 100,
    group_name: 'research',
    account: 'physics_dept',
    exit_code: 0,
    exit_status: 0,
    state: 'RUNNING',
    job_state: 0,
    priority: 4294901760,
    cpus_per_task: 4,
    num_tasks: 8,
    num_cpus: 32,
    num_nodes: 1,
    min_nodes: 1,
    required_nodes: [],
    allocated_nodes: ['node001'],
    memory_per_node: 65536,
    memory_per_cpu: 2048,
    memory_per_task: 8192,
    start_time: Math.floor(Date.now() / 1000) - 7200,
    end_time: 0,
    submit_time: Math.floor(Date.now() / 1000) - 7220,
    suspend_time: 0,
    nice: 0,
    partition: 'compute',
    priority_tier: 0,
    resize_time: 0
  },
  {
    id: 1002,
    name: 'data_analysis',
    user_id: 1001,
    user_name: 'bob',
    group_id: 100,
    group_name: 'research',
    account: 'physics_dept',
    exit_code: 0,
    exit_status: 0,
    state: 'RUNNING',
    job_state: 0,
    priority: 4294901758,
    cpus_per_task: 1,
    num_tasks: 16,
    num_cpus: 16,
    num_nodes: 2,
    min_nodes: 1,
    required_nodes: [],
    allocated_nodes: ['node001', 'node003'],
    memory_per_node: 32768,
    memory_per_cpu: 2048,
    memory_per_task: 2048,
    start_time: Math.floor(Date.now() / 1000) - 3600,
    end_time: 0,
    submit_time: Math.floor(Date.now() / 1000) - 3700,
    suspend_time: 0,
    nice: 0,
    partition: 'gpu',
    priority_tier: 0,
    resize_time: 0
  },
  {
    id: 1003,
    name: 'ml_training',
    user_id: 1002,
    user_name: 'charlie',
    group_id: 101,
    group_name: 'ml_team',
    account: 'ai_research',
    exit_code: 0,
    exit_status: 0,
    state: 'PENDING',
    job_state: 1,
    priority: 4294901756,
    cpus_per_task: 8,
    num_tasks: 4,
    num_cpus: 32,
    num_nodes: 1,
    min_nodes: 1,
    required_nodes: [],
    allocated_nodes: [],
    memory_per_node: 131072,
    memory_per_cpu: 4096,
    memory_per_task: 32768,
    start_time: 0,
    end_time: 0,
    submit_time: Math.floor(Date.now() / 1000) - 600,
    suspend_time: 0,
    nice: 0,
    partition: 'gpu',
    priority_tier: 0,
    resize_time: 0
  }
];
