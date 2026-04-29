import type { Account } from "$lib/types/slurm";

const noVal32 = (n: number) => ({ set: true, infinite: false, number: n });

export const accounts: Account[] = [
	{
		name: "root",
		organization: "HPC Center",
		description: "Root account",
		parent_account: "",
		flags: [],
		associations: []
	},
	{
		name: "physics",
		organization: "Physics Department",
		description: "Physics research group",
		parent_account: "root",
		flags: [],
		associations: [
			{
				cluster: "hpc01",
				account: "physics",
				user: "alice",
				partition: "",
				flags: [],
				max_jobs: {
					running: noVal32(50),
					submitted: noVal32(200),
					per_wall_clock: noVal32(0)
				},
				min_priority: noVal32(0),
				default_qos: "normal",
				fairshare: 1.0,
				grps_tres: [],
				grps_tres_mins: [],
				grps_tres_run_mins: [],
				tres: [],
				tres_mins: [],
				tres_run_mins: []
			}
		]
	},
	{
		name: "biology",
		organization: "Biology Department",
		description: "Biology research group",
		parent_account: "root",
		flags: [],
		associations: [
			{
				cluster: "hpc01",
				account: "biology",
				user: "bob",
				partition: "",
				flags: [],
				max_jobs: {
					running: noVal32(30),
					submitted: noVal32(100),
					per_wall_clock: noVal32(0)
				},
				min_priority: noVal32(0),
				default_qos: "normal",
				fairshare: 0.8,
				grps_tres: [],
				grps_tres_mins: [],
				grps_tres_run_mins: [],
				tres: [],
				tres_mins: [],
				tres_run_mins: []
			},
			{
				cluster: "hpc01",
				account: "biology",
				user: "dave",
				partition: "",
				flags: [],
				max_jobs: {
					running: noVal32(20),
					submitted: noVal32(80),
					per_wall_clock: noVal32(0)
				},
				min_priority: noVal32(0),
				default_qos: "normal",
				fairshare: 0.5,
				grps_tres: [],
				grps_tres_mins: [],
				grps_tres_run_mins: [],
				tres: [],
				tres_mins: [],
				tres_run_mins: []
			}
		]
	},
	{
		name: "cs",
		organization: "Computer Science Department",
		description: "CS research group",
		parent_account: "root",
		flags: [],
		associations: [
			{
				cluster: "hpc01",
				account: "cs",
				user: "carol",
				partition: "",
				flags: [],
				max_jobs: {
					running: noVal32(40),
					submitted: noVal32(150),
					per_wall_clock: noVal32(0)
				},
				min_priority: noVal32(0),
				default_qos: "gpu",
				fairshare: 1.2,
				grps_tres: [],
				grps_tres_mins: [],
				grps_tres_run_mins: [],
				tres: [],
				tres_mins: [],
				tres_run_mins: []
			}
		]
	},
	{
		name: "earth-sci",
		organization: "Earth Sciences Department",
		description: "Earth sciences research group",
		parent_account: "root",
		flags: [],
		associations: [
			{
				cluster: "hpc01",
				account: "earth-sci",
				user: "eve",
				partition: "",
				flags: [],
				max_jobs: {
					running: noVal32(25),
					submitted: noVal32(100),
					per_wall_clock: noVal32(0)
				},
				min_priority: noVal32(0),
				default_qos: "normal",
				fairshare: 0.6,
				grps_tres: [],
				grps_tres_mins: [],
				grps_tres_run_mins: [],
				tres: [],
				tres_mins: [],
				tres_run_mins: []
			}
		]
	}
];
