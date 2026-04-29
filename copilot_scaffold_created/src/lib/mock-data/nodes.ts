export interface Node {
  name: string;
  address: string;
  hostname: string;
  architecture: string;
  operating_system: string;
  state: string[];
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
  partitions: string[];
}

export const mockNodes: Node[] = [
  {
    name: 'node001',
    address: '10.0.1.1',
    hostname: 'compute001',
    architecture: 'x86_64',
    operating_system: 'Linux 5.15.0',
    state: ['ALLOCATED'],
    cores: 16,
    cpus: 32,
    effective_cpus: 32,
    sockets: 2,
    threads: 2,
    real_memory: 131072,
    alloc_memory: 98304,
    alloc_cpus: 28,
    alloc_idle_cpus: 4,
    cpu_load: 87,
    temporary_disk: 204800,
    weight: 1,
    partitions: ['compute', 'gpu']
  },
  {
    name: 'node002',
    address: '10.0.1.2',
    hostname: 'compute002',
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
    partitions: ['compute']
  },
  {
    name: 'node003',
    address: '10.0.1.3',
    hostname: 'gpu001',
    architecture: 'x86_64',
    operating_system: 'Linux 5.15.0',
    state: ['ALLOCATED', 'MIXED'],
    cores: 32,
    cpus: 64,
    effective_cpus: 64,
    sockets: 2,
    threads: 2,
    real_memory: 262144,
    alloc_memory: 196608,
    alloc_cpus: 48,
    alloc_idle_cpus: 16,
    cpu_load: 72,
    temporary_disk: 409600,
    weight: 10,
    partitions: ['gpu']
  },
  {
    name: 'node004',
    address: '10.0.1.4',
    hostname: 'gpu002',
    architecture: 'x86_64',
    operating_system: 'Linux 5.15.0',
    state: ['DOWN'],
    cores: 32,
    cpus: 64,
    effective_cpus: 0,
    sockets: 2,
    threads: 2,
    real_memory: 262144,
    alloc_memory: 0,
    alloc_cpus: 0,
    alloc_idle_cpus: 0,
    cpu_load: 0,
    temporary_disk: 409600,
    weight: 10,
    partitions: ['gpu']
  }
];
