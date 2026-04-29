export interface User {
  name: string;
  uid: number;
  admin_level: string;
  default_account: string;
}

export const mockUsers: User[] = [
  {
    name: 'alice',
    uid: 1000,
    admin_level: 'None',
    default_account: 'physics_dept'
  },
  {
    name: 'bob',
    uid: 1001,
    admin_level: 'None',
    default_account: 'physics_dept'
  },
  {
    name: 'charlie',
    uid: 1002,
    admin_level: 'Operator',
    default_account: 'ai_research'
  },
  {
    name: 'root',
    uid: 0,
    admin_level: 'Administrator',
    default_account: ''
  }
];
