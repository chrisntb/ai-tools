<script lang="ts">
	import {
		Card,
		CardContent,
		CardHeader,
		CardTitle
	} from '$lib/components/ui/card';
	import { Badge } from '$lib/components/ui/badge';
	import { Input } from '$lib/components/ui/input';
	import { nodes } from '$lib/mock-data/nodes';
	import { Server } from '@lucide/svelte';
	import ThemeToggle from '$lib/components/ThemeToggle.svelte';

	let searchQuery = $state('');

	function formatBytes(mb: number): string {
		if (mb >= 1024) return `${(mb / 1024).toFixed(1)} GB`;
		return `${mb} MB`;
	}

	function filteredNodes() {
		if (!searchQuery) return nodes;
		const q = searchQuery.toLowerCase();
		return nodes.filter(
			(n) =>
				n.name.toLowerCase().includes(q) ||
				n.state.some((s) => s.toLowerCase().includes(q)) ||
				n.partitions.some((p) => p.toLowerCase().includes(q)) ||
				n.features.some((f) => f.toLowerCase().includes(q)) ||
				n.gres.toLowerCase().includes(q)
		);
	}

	function nodeStateBadge(state: string[]) {
		if (state.includes('ALLOCATED')) return { label: 'Allocated', variant: 'default' as const };
		if (state.includes('MIXED')) return { label: 'Mixed', variant: 'default' as const };
		if (state.includes('IDLE')) return { label: 'Idle', variant: 'secondary' as const };
		if (state.includes('DRAINED')) return { label: 'Drained', variant: 'destructive' as const };
		if (state.includes('DOWN')) return { label: 'Down', variant: 'destructive' as const };
		if (state.includes('DRAINING')) return { label: 'Draining', variant: 'outline' as const };
		if (state.includes('COMPLETING')) return { label: 'Completing', variant: 'outline' as const };
		return { label: state.join(', '), variant: 'outline' as const };
	}

	const totalNodes = nodes.length;
	const allocatedNodes = nodes.filter((n) => n.state.includes('ALLOCATED') || n.state.includes('MIXED')).length;
	const idleNodes = nodes.filter((n) => n.state.includes('IDLE')).length;
	const downNodes = nodes.filter((n) => n.state.includes('DOWN') || n.state.includes('DRAINED')).length;
</script>

<div class="flex min-h-screen">
	<!-- Sidebar -->
	<aside class="w-64 border-r bg-card p-6">
		<div class="flex items-center justify-between mb-4">
			<span class="text-sm font-semibold">Navigation</span>
			<ThemeToggle />
		</div>
		<nav class="flex flex-col gap-2">
			<a href="/" class="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground">
				Overview
			</a>
			<a href="/nodes" class="rounded-md px-3 py-2 text-sm font-medium text-foreground bg-accent">Nodes</a>
			<a href="/jobs" class="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground">Jobs</a>
			<a href="/partitions" class="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground">Partitions</a>
			<a href="/reservations" class="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground">Reservations</a>
			<a href="/accounts" class="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground">Accounts & Users</a>
		</nav>
	</aside>

	<!-- Main Content -->
	<main class="flex-1 p-8">
		<div class="mx-auto max-w-7xl">
			<div class="mb-6">
				<div class="flex items-center gap-2">
					<Server class="h-6 w-6" />
					<h1 class="text-3xl font-bold tracking-tight">Nodes</h1>
				</div>
				<p class="mt-2 text-muted-foreground">Cluster compute nodes status and details</p>
			</div>

			<!-- Summary Cards -->
			<div class="grid gap-4 md:grid-cols-4 mb-6">
				<Card>
					<CardHeader class="pb-2"><CardTitle class="text-sm font-medium">Total</CardTitle></CardHeader>
					<CardContent><div class="text-2xl font-bold">{totalNodes}</div></CardContent>
				</Card>
				<Card>
					<CardHeader class="pb-2"><CardTitle class="text-sm font-medium">Allocated</CardTitle></CardHeader>
					<CardContent><div class="text-2xl font-bold text-green-600">{allocatedNodes}</div></CardContent>
				</Card>
				<Card>
					<CardHeader class="pb-2"><CardTitle class="text-sm font-medium">Idle</CardTitle></CardHeader>
					<CardContent><div class="text-2xl font-bold text-blue-600">{idleNodes}</div></CardContent>
				</Card>
				<Card>
					<CardHeader class="pb-2"><CardTitle class="text-sm font-medium">Down/Drained</CardTitle></CardHeader>
					<CardContent><div class="text-2xl font-bold text-red-600">{downNodes}</div></CardContent>
				</Card>
			</div>

			<!-- Search -->
			<div class="mb-4">
				<Input
					type="text"
					placeholder="Search nodes by name, state, partition, features, or GRES..."
					bind:value={searchQuery}
					class="max-w-md"
				/>
			</div>

			<!-- Nodes Table -->
			<div class="rounded-md border">
				<table class="w-full text-sm">
					<thead class="bg-muted">
						<tr>
							<th class="px-4 py-2 text-left font-medium">Name</th>
							<th class="px-4 py-2 text-left font-medium">State</th>
							<th class="px-4 py-2 text-left font-medium">CPUs</th>
							<th class="px-4 py-2 text-left font-medium">Alloc CPUs</th>
							<th class="px-4 py-2 text-left font-medium">Idle CPUs</th>
							<th class="px-4 py-2 text-left font-medium">Memory</th>
							<th class="px-4 py-2 text-left font-medium">Alloc Memory</th>
							<th class="px-4 py-2 text-left font-medium">CPU Load</th>
							<th class="px-4 py-2 text-left font-medium">GRES</th>
							<th class="px-4 py-2 text-left font-medium">Features</th>
							<th class="px-4 py-2 text-left font-medium">Partitions</th>
						</tr>
					</thead>
					<tbody>
						{#each filteredNodes() as node}
							{@const badge = nodeStateBadge(node.state)}
							<tr class="border-t hover:bg-muted/50">
								<td class="px-4 py-2 font-mono font-medium">{node.name}</td>
								<td class="px-4 py-2"><Badge variant={badge.variant}>{badge.label}</Badge></td>
								<td class="px-4 py-2">{node.cpus}</td>
								<td class="px-4 py-2">{node.alloc_cpus}</td>
								<td class="px-4 py-2">{node.alloc_idle_cpus}</td>
								<td class="px-4 py-2">{formatBytes(node.real_memory)}</td>
								<td class="px-4 py-2">{formatBytes(node.alloc_memory)}</td>
								<td class="px-4 py-2">{node.cpu_load}%</td>
								<td class="px-4 py-2 text-muted-foreground">{node.gres || '-'}</td>
								<td class="px-4 py-2 text-muted-foreground">
									<div class="flex flex-wrap gap-1">
										{#each node.features as f}
											<Badge variant="outline" class="text-xs">{f}</Badge>
										{/each}
									</div>
								</td>
								<td class="px-4 py-2 text-muted-foreground">{node.partitions.join(', ')}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>
	</main>
</div>
