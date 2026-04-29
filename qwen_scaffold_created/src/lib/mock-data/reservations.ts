import type { Reservation } from "$lib/types/slurm";

const noVal64 = (n: number) => ({ set: true, infinite: false, number: n });

export const reservations: Reservation[] = [
	{
		name: "maintenance-weekly",
		accounts: "root",
		groups: "sysadmin",
		users: "sysadmin",
		licenses: "",
		features: "",
		flags: ["MAINT", "WEEKLY"],
		partition: "compute",
		node_list: "n004",
		node_count: 1,
		core_count: 0,
		start_time: noVal64(1710115200),
		end_time: noVal64(1710122400),
		tres: ""
	},
	{
		name: "physics-reserved",
		accounts: "physics",
		groups: "",
		users: "alice",
		licenses: "",
		features: "gpu,a100",
		flags: ["IGNORE_JOBS"],
		partition: "gpu",
		node_list: "n002",
		node_count: 1,
		core_count: 16,
		start_time: noVal64(1710100800),
		end_time: noVal64(1710187200),
		tres: "cpu=16,node=1,gres/gpu=4"
	},
	{
		name: "ai-training",
		accounts: "cs",
		groups: "",
		users: "carol",
		licenses: "",
		features: "h100,nvlink",
		flags: [],
		partition: "ai",
		node_list: "n005",
		node_count: 1,
		core_count: 32,
		start_time: noVal64(1710086400),
		end_time: noVal64(1710345600),
		tres: "cpu=32,node=1,gres/gpu=4"
	}
];
