export interface Partition {
  name: string;
  state: string;
  max_time_per_job: number;
  total_cpus: number;
  total_nodes: number;
  allocated_cpus: number;
  allocated_nodes: number;
  idle_cpus: number;
  idle_nodes: number;
  node_list: string[];
  default: boolean;
  over_time_limit: string;
  grace_time: number;
  priority: number;
}

export const mockPartitions: Partition[] = [
  {
    name: 'compute',
    state: 'UP',
    max_time_per_job: 86400,
    total_cpus: 64,
    total_nodes: 2,
    allocated_cpus: 28,
    allocated_nodes: 1,
    idle_cpus: 36,
    idle_nodes: 1,
    node_list: ['node001', 'node002'],
    default: true,
    over_time_limit: 'NONE',
    grace_time: 0,
    priority: 1
  },
  {
    name: 'gpu',
    state: 'UP',
    max_time_per_job: 172800,
    total_cpus: 128,
    total_nodes: 2,
    allocated_cpus: 48,
    allocated_nodes: 1,
    idle_cpus: 0,
    idle_nodes: 0,
    node_list: ['node003', 'node004'],
    default: false,
    over_time_limit: 'NONE',
    grace_time: 0,
    priority: 10
  },
  {
    name: 'memory',
    state: 'UP',
    max_time_per_job: 259200,
    total_cpus: 32,
    total_nodes: 1,
    allocated_cpus: 0,
    allocated_nodes: 0,
    idle_cpus: 32,
    idle_nodes: 1,
    node_list: ['node002'],
    default: false,
    over_time_limit: 'NONE',
    grace_time: 0,
    priority: 5
  }
];
