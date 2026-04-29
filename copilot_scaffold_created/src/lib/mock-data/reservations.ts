export interface Reservation {
  name: string;
  node_list: string[];
  start_time: number;
  end_time: number;
  cores: number;
  cpus: number;
  account: string;
  users: string[];
  features: string[];
  partition: string;
  state: string;
}

export const mockReservations: Reservation[] = [
  {
    name: 'maintenance_window',
    node_list: ['node004'],
    start_time: Math.floor(Date.now() / 1000) + 86400,
    end_time: Math.floor(Date.now() / 1000) + 90000,
    cores: 32,
    cpus: 64,
    account: 'maintenance',
    users: ['root'],
    features: ['gpu'],
    partition: 'gpu',
    state: 'ACTIVE'
  },
  {
    name: 'workshops',
    node_list: ['node001', 'node002'],
    start_time: Math.floor(Date.now() / 1000) + 604800,
    end_time: Math.floor(Date.now() / 1000) + 691200,
    cores: 32,
    cpus: 64,
    account: 'training',
    users: ['alice', 'bob', 'charlie'],
    features: ['cpu'],
    partition: 'compute',
    state: 'ACTIVE'
  }
];
