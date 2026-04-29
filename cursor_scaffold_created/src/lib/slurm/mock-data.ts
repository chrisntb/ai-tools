import type { DbAccountsResponse, DbTresResponse, DbUsersResponse } from './slurmdb-types.js';
import type { JobsResponse, NodesResponse, PartitionsResponse } from './types.js';
import accountsJson from './mock/accounts-response.json';
import jobsJson from './mock/jobs-response.json';
import nodesJson from './mock/nodes-response.json';
import partitionsJson from './mock/partitions-response.json';
import tresJson from './mock/tres-response.json';
import usersJson from './mock/users-response.json';

/** Mock cluster data taken from `slurm-openapi-full.json` response examples (`/slurm/v0.0.39/*`). */
export const mockNodesResponse: NodesResponse = nodesJson as NodesResponse;
export const mockJobsResponse: JobsResponse = jobsJson as JobsResponse;
export const mockPartitionsResponse: PartitionsResponse = partitionsJson as PartitionsResponse;

/** Mock SlurmDB examples (`/slurmdb/v0.0.44/*`). */
export const mockAccountsResponse: DbAccountsResponse = accountsJson as DbAccountsResponse;
export const mockUsersResponse: DbUsersResponse = usersJson as DbUsersResponse;
export const mockTresResponse: DbTresResponse = tresJson as DbTresResponse;

export const MOCK_CLUSTER_NAME = mockJobsResponse.jobs?.[0]?.cluster ?? 'hpc01';
