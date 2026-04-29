<script lang="ts">
	import {
		Card,
		CardContent,
		CardHeader,
		CardTitle
	} from '$lib/components/ui/card';
	import { Badge } from '$lib/components/ui/badge';
	import { partitions } from '$lib/mock-data/partitions';
	import { Layers } from '@lucide/svelte';
	import ThemeToggle from '$lib/components/ThemeToggle.svelte';

	function partitionStateBadge(state: string[]) {
		if (state.includes('UP')) return { label: 'UP', variant: 'default' as const };
		if (state.includes('DOWN')) return { label: 'DOWN', variant: 'destructive' as const };
		if (state.includes('DRAIN')) return { label: 'DRAIN', variant: 'outline' as const };
		return { label: state.join(', '), variant: 'outline' as const };
	}

	function formatNoVal(v: { set: boolean; infinite: boolean; number: number }): string {
		if (!v.set && !v.infinite) return '-';
		if (v.infinite) return '∞';
		return String(v.number);
	}

	const totalPartitions = partitions.length;
	const upPartitions = partitions.filter((p) => p.partition.state.includes('UP')).length;
	const downPartitions = partitions.filter((p) => p.partition.state.includes('DOWN')).length;
</script>

<div class="flex min-h-screen">
	<!-- Sidebar -->
	<aside class="w-64 border-r bg-card p-6">
		<div class="flex items-center justify-between mb-4">
			<span class="text-sm font-semibold">Navigation</span>
			<ThemeToggle />
		</div>
		<nav class="flex flex-col gap-2">
			<a href="/" class="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground">Overview</a>
			<a href="/nodes" class="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground">Nodes</a>
			<a href="/jobs" class="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground">Jobs</a>
			<a href="/partitions" class="rounded-md px-3 py-2 text-sm font-medium text-foreground bg-accent">Partitions</a>
			<a href="/reservations" class="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground">Reservations</a>
			<a href="/accounts" class="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground">Accounts & Users</a>
		</nav>
	</aside>

	<!-- Main Content -->
	<main class="flex-1 p-8">
		<div class="mx-auto max-w-7xl">
			<div class="mb-6">
				<div class="flex items-center gap-2">
					<Layers class="h-6 w-6" />
					<h1 class="text-3xl font-bold tracking-tight">Partitions</h1>
				</div>
				<p class="mt-2 text-muted-foreground">Scheduler partitions configuration</p>
			</div>

			<!-- Summary Cards -->
			<div class="grid gap-4 md:grid-cols-3 mb-6">
				<Card>
					<CardHeader class="pb-2"><CardTitle class="text-sm font-medium">Total</CardTitle></CardHeader>
					<CardContent><div class="text-2xl font-bold">{totalPartitions}</div></CardContent>
				</Card>
				<Card>
					<CardHeader class="pb-2"><CardTitle class="text-sm font-medium">Up</CardTitle></CardHeader>
					<CardContent><div class="text-2xl font-bold text-green-600">{upPartitions}</div></CardContent>
				</Card>
				<Card>
					<CardHeader class="pb-2"><CardTitle class="text-sm font-medium">Down</CardTitle></CardHeader>
					<CardContent><div class="text-2xl font-bold text-red-600">{downPartitions}</div></CardContent>
				</Card>
			</div>

			<!-- Partitions Table -->
			<div class="rounded-md border">
				<table class="w-full text-sm">
					<thead class="bg-muted">
						<tr>
							<th class="px-4 py-2 text-left font-medium">Name</th>
							<th class="px-4 py-2 text-left font-medium">State</th>
							<th class="px-4 py-2 text-left font-medium">Nodes</th>
							<th class="px-4 py-2 text-left font-medium">Total CPUs</th>
							<th class="px-4 py-2 text-left font-medium">Default Mem/CPU</th>
							<th class="px-4 py-2 text-left font-medium">Max Time</th>
							<th class="px-4 py-2 text-left font-medium">Max Nodes</th>
							<th class="px-4 py-2 text-left font-medium">QOS</th>
							<th class="px-4 py-2 text-left font-medium">Priority Factor</th>
						</tr>
					</thead>
					<tbody>
						{#each partitions as p}
							{@const badge = partitionStateBadge(p.partition.state)}
							<tr class="border-t hover:bg-muted/50">
								<td class="px-4 py-2 font-mono font-medium">{p.name}</td>
								<td class="px-4 py-2"><Badge variant={badge.variant}>{badge.label}</Badge></td>
								<td class="px-4 py-2">{p.nodes.configured} ({p.nodes.total})</td>
								<td class="px-4 py-2">{p.cpus.total}</td>
								<td class="px-4 py-2">{p.defaults.memory_per_cpu} MB</td>
								<td class="px-4 py-2">{formatNoVal(p.maximums.time)}</td>
								<td class="px-4 py-2">{formatNoVal(p.maximums.nodes)}</td>
								<td class="px-4 py-2 text-muted-foreground">{p.qos.assigned}</td>
								<td class="px-4 py-2">{p.priority.job_factor}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>
	</main>
</div>
