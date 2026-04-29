import type { DbUser } from "$lib/types/slurm";

const noVal32 = (n: number) => ({ set: true, infinite: false, number: n });

export const users: DbUser[] = [
	{
		name: "alice",
		emails: ["alice @university.edu"],
		default_account: "physics",
		admin_level: "None",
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
		name: "bob",
		emails: ["bob @university.edu"],
		default_account: "biology",
		admin_level: "None",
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
			}
		]
	},
	{
		name: "carol",
		emails: ["carol @university.edu"],
		default_account: "cs",
		admin_level: "None",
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
		name: "dave",
		emails: ["dave @university.edu"],
		default_account: "biology",
		admin_level: "None",
		associations: [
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
		name: "eve",
		emails: ["eve @university.edu"],
		default_account: "earth-sci",
		admin_level: "None",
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
	},
	{
		name: "sysadmin",
		emails: ["admin @hpc-center.org"],
		default_account: "root",
		admin_level: "Administrator",
		associations: [
			{
				cluster: "hpc01",
				account: "root",
				user: "sysadmin",
				partition: "",
				flags: [],
				max_jobs: {
					running: { set: false, infinite: true, number: 0 },
					submitted: { set: false, infinite: true, number: 0 },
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
	}
];
