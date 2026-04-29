/**
 * SlurmDB (`/slurmdb/v0.0.44`) types aligned with `slurm-openapi-full.json`.
 * Nested association limit objects match the spec; optional fields reflect API variability.
 */

import type { NoValUint32 } from './types.js';

export interface DbCoordinator {
	name: string;
	direct?: boolean;
}

export type DbTresType = 'cpu' | 'mem' | 'node' | 'billing' | 'gres' | 'license' | 'bb';

export interface DbTres {
	id: number;
	type: DbTresType | string;
	name: string;
	count?: number;
}

export interface DbAssociationJobLimits {
	running?: NoValUint32;
	submitted?: NoValUint32;
	per_wall_clock?: NoValUint32;
}

export interface DbAssociationMax {
	jobs?: DbAssociationJobLimits;
	tres_per_job?: DbTres[];
	tres_per_hour?: DbTres[];
	tres_per_day?: DbTres[];
	tres_per_week?: DbTres[];
	tres_per_minute?: DbTres[];
	wall_clock?: NoValUint32;
}

export interface DbAssociationMin {
	priority_threshold?: NoValUint32;
}

export interface DbAssociationUsage {
	cpu?: number;
	submitted_jobs?: number;
	elapsed_cpu_seconds?: number;
}

export interface DbAssociation {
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
	priority?: NoValUint32;
	comment?: string;
	flags?: string[];
	max?: DbAssociationMax;
	min?: DbAssociationMin;
	usage?: DbAssociationUsage;
}

export interface DbAccount {
	name: string;
	description?: string;
	organization?: string;
	coordinators?: DbCoordinator[];
	associations?: DbAssociation[];
	flags?: string[];
}

export type DbUserAdminLevel = 'none' | 'operator' | 'administrator';

export interface DbUser {
	name: string;
	default_account?: string;
	default_wckey?: string;
	admin_level?: DbUserAdminLevel;
	associations?: DbAssociation[];
	coordinators?: DbCoordinator[];
	flags?: string[];
}

export interface DbAccountsResponse {
	accounts?: DbAccount[];
}

export interface DbUsersResponse {
	users?: DbUser[];
}

export interface DbTresResponse {
	tres?: DbTres[];
}
