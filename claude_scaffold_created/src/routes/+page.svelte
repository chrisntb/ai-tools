<script lang="ts">
	import { nodes, jobs, partitions, reservations } from '$lib/mock-data';
	import { formatMemory } from '$lib/helpers';
	import * as Card from '$lib/components/ui/card/index.js';
	import { Badge } from '$lib/components/ui/badge/index.js';
	import { Server, ListTodo, Layers, CalendarClock, Cpu, MemoryStick, Activity } from '@lucide/svelte';

	const totalCpus = nodes.reduce((sum, n) => sum + n.cpus, 0);
	const allocCpus = nodes.reduce((sum, n) => sum + n.alloc_cpus, 0);
	const totalMemory = nodes.reduce((sum, n) => sum + n.real_memory, 0);
	const allocMemory = nodes.reduce((sum, n) => sum + n.alloc_memory, 0);

	const nodesByState = nodes.reduce(
		(acc, n) => {
			const state = n.state[0] ?? 'UNKNOWN';
			acc[state] = (acc[state] ?? 0) + 1;
			return acc;
		},
		{} as Record<string, number>
	);

	const runningJobs = jobs.filter((j) => j.job_state[0] === 'RUNNING').length;
	const pendingJobs = jobs.filter((j) => j.job_state[0] === 'PENDING').length;

	const cpuUtilPct = totalCpus > 0 ? Math.round((allocCpus / totalCpus) * 100) : 0;
	const memUtilPct = totalMemory > 0 ? Math.round((allocMemory / totalMemory) * 100) : 0;
</script>

<div class="space-y-6">
	<div>
		<h1 class="text-2xl font-bold">Cluster Overview</h1>
		<p class="text-sm text-muted-foreground">hpc01 &middot; Slurm 23.11.4</p>
	</div>

	<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
		<Card.Card>
			<Card.CardHeader class="flex flex-row items-center justify-between pb-2">
				<Card.CardTitle class="text-sm font-medium">Nodes</Card.CardTitle>
				<Server class="h-4 w-4 text-muted-foreground" />
			</Card.CardHeader>
			<Card.CardContent>
				<div class="text-2xl font-bold">{nodes.length}</div>
				<div class="mt-1 flex flex-wrap gap-1">
					{#each Object.entries(nodesByState) as [state, count]}
						<Badge variant="outline" class="text-xs">{count} {state}</Badge>
					{/each}
				</div>
			</Card.CardContent>
		</Card.Card>

		<Card.Card>
			<Card.CardHeader class="flex flex-row items-center justify-between pb-2">
				<Card.CardTitle class="text-sm font-medium">Jobs</Card.CardTitle>
				<ListTodo class="h-4 w-4 text-muted-foreground" />
			</Card.CardHeader>
			<Card.CardContent>
				<div class="text-2xl font-bold">{jobs.length}</div>
				<p class="text-xs text-muted-foreground">
					{runningJobs} running &middot; {pendingJobs} pending
				</p>
			</Card.CardContent>
		</Card.Card>

		<Card.Card>
			<Card.CardHeader class="flex flex-row items-center justify-between pb-2">
				<Card.CardTitle class="text-sm font-medium">CPU Utilization</Card.CardTitle>
				<Cpu class="h-4 w-4 text-muted-foreground" />
			</Card.CardHeader>
			<Card.CardContent>
				<div class="text-2xl font-bold">{cpuUtilPct}%</div>
				<p class="text-xs text-muted-foreground">{allocCpus} / {totalCpus} CPUs allocated</p>
				<div class="mt-2 h-2 w-full overflow-hidden rounded-full bg-secondary">
					<div class="h-full rounded-full bg-primary" style="width: {cpuUtilPct}%"></div>
				</div>
			</Card.CardContent>
		</Card.Card>

		<Card.Card>
			<Card.CardHeader class="flex flex-row items-center justify-between pb-2">
				<Card.CardTitle class="text-sm font-medium">Memory Utilization</Card.CardTitle>
				<MemoryStick class="h-4 w-4 text-muted-foreground" />
			</Card.CardHeader>
			<Card.CardContent>
				<div class="text-2xl font-bold">{memUtilPct}%</div>
				<p class="text-xs text-muted-foreground">
					{formatMemory(allocMemory)} / {formatMemory(totalMemory)} allocated
				</p>
				<div class="mt-2 h-2 w-full overflow-hidden rounded-full bg-secondary">
					<div class="h-full rounded-full bg-primary" style="width: {memUtilPct}%"></div>
				</div>
			</Card.CardContent>
		</Card.Card>
	</div>

	<div class="grid gap-4 lg:grid-cols-2">
		<Card.Card>
			<Card.CardHeader>
				<Card.CardTitle class="flex items-center gap-2">
					<Activity class="h-4 w-4" />
					Running Jobs
				</Card.CardTitle>
			</Card.CardHeader>
			<Card.CardContent>
				<div class="space-y-3">
					{#each jobs.filter((j) => j.job_state[0] === 'RUNNING') as job}
						<div class="flex items-center justify-between rounded-md border p-3">
							<div>
								<div class="font-medium">{job.name}</div>
								<div class="text-xs text-muted-foreground">
									{job.user_name} &middot; {job.account} &middot; {job.partition}
								</div>
							</div>
							<div class="text-right">
								<Badge variant="default">RUNNING</Badge>
								<div class="mt-1 text-xs text-muted-foreground">
									{job.nodes ?? 'N/A'} &middot; {job.cpus?.number ?? 0} CPUs
								</div>
							</div>
						</div>
					{/each}
				</div>
			</Card.CardContent>
		</Card.Card>

		<Card.Card>
			<Card.CardHeader>
				<Card.CardTitle class="flex items-center gap-2">
					<Layers class="h-4 w-4" />
					Partitions
				</Card.CardTitle>
			</Card.CardHeader>
			<Card.CardContent>
				<div class="space-y-3">
					{#each partitions as partition}
						<div class="flex items-center justify-between rounded-md border p-3">
							<div>
								<div class="font-medium">{partition.name}</div>
								<div class="text-xs text-muted-foreground">
									{partition.nodes.total} nodes &middot; {partition.cpus.total} CPUs
								</div>
							</div>
							<Badge variant={partition.partition.state[0] === 'UP' ? 'default' : 'destructive'}>
								{partition.partition.state[0]}
							</Badge>
						</div>
					{/each}
				</div>
			</Card.CardContent>
		</Card.Card>
	</div>

	{#if reservations.length > 0}
		<Card.Card>
			<Card.CardHeader>
				<Card.CardTitle class="flex items-center gap-2">
					<CalendarClock class="h-4 w-4" />
					Upcoming Reservations
				</Card.CardTitle>
			</Card.CardHeader>
			<Card.CardContent>
				<div class="space-y-3">
					{#each reservations as resv}
						<div class="flex items-center justify-between rounded-md border p-3">
							<div>
								<div class="font-medium">{resv.name}</div>
								<div class="text-xs text-muted-foreground">
									{resv.node_count} nodes &middot; {resv.partition ?? 'N/A'}
								</div>
							</div>
							<div class="flex gap-1">
								{#each resv.flags as flag}
									<Badge variant="outline" class="text-xs">{flag}</Badge>
								{/each}
							</div>
						</div>
					{/each}
				</div>
			</Card.CardContent>
		</Card.Card>
	{/if}
</div>
