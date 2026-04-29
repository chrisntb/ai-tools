export interface Account {
  name: string;
  organization: string;
  description: string;
  parent: string;
}

export const mockAccounts: Account[] = [
  {
    name: 'physics_dept',
    organization: 'College of Sciences',
    description: 'Physics department research account',
    parent: ''
  },
  {
    name: 'ai_research',
    organization: 'Engineering',
    description: 'Artificial intelligence and machine learning research',
    parent: ''
  },
  {
    name: 'training',
    organization: 'Education',
    description: 'Training and educational workshops',
    parent: ''
  }
];
