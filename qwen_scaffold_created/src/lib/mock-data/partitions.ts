import type { Partition } from "$lib/types/slurm";

const noVal32 = (n: number) => ({ set: true, infinite: false, number: n });

export const partitions: Partition[] = [
	{
		name: "compute",
		cluster: "hpc01",
		nodes: { configured: "n[001-005]", total: 5 },
		cpus: { total: 224 },
		defaults: { memory_per_cpu: 4096, time: noVal32(86400) },
		maximums: { nodes: noVal32(5), time: noVal32(604800), cpus_per_node: noVal32(64) },
		minimums: { nodes: 1 },
		qos: { allowed: "normal,short", deny: "", assigned: "normal" },
		tres: { configured: "cpu=224,node=5,mem=896G" },
		priority: { job_factor: 1, tier: 1 },
		partition: { state: ["UP"] }
	},
	{
		name: "gpu",
		cluster: "hpc01",
		nodes: { configured: "n[001-002,004-005]", total: 4 },
		cpus: { total: 160 },
		defaults: { memory_per_cpu: 4096, time: noVal32(86400) },
		maximums: { nodes: noVal32(4), time: noVal32(259200), cpus_per_node: noVal32(64) },
		minimums: { nodes: 1 },
		qos: { allowed: "normal,gpu", deny: "", assigned: "gpu" },
		tres: { configured: "cpu=160,node=4,mem=656G,gres/gpu=20" },
		priority: { job_factor: 2, tier: 1 },
		partition: { state: ["UP"] }
	},
	{
		name: "highmem",
		cluster: "hpc01",
		nodes: { configured: "n003", total: 1 },
		cpus: { total: 64 },
		defaults: { memory_per_cpu: 4096, time: noVal32(172800) },
		maximums: { nodes: noVal32(1), time: noVal32(604800), cpus_per_node: noVal32(64) },
		minimums: { nodes: 1 },
		qos: { allowed: "normal,long", deny: "", assigned: "normal" },
		tres: { configured: "cpu=64,node=1,mem=256G" },
		priority: { job_factor: 1, tier: 2 },
		partition: { state: ["UP"] }
	},
	{
		name: "ai",
		cluster: "hpc01",
		nodes: { configured: "n005", total: 1 },
		cpus: { total: 64 },
		defaults: { memory_per_cpu: 4096, time: noVal32(259200) },
		maximums: { nodes: noVal32(1), time: noVal32(1209600), cpus_per_node: noVal32(64) },
		minimums: { nodes: 1 },
		qos: { allowed: "gpu,ai", deny: "", assigned: "gpu" },
		tres: { configured: "cpu=64,node=1,mem=256G,gres/gpu=8" },
		priority: { job_factor: 3, tier: 1 },
		partition: { state: ["UP"] }
	}
];
