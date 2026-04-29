<script lang="ts">
	import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '$lib/components/ui/card';
	import { Badge } from '$lib/components/ui/badge';
	import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '$lib/components/ui/table';
	import { nodes, jobs, partitions, reservations, accounts, users, tres, associations, formatMemoryMB, formatCpuSeconds } from '$lib/data/mock';

	const cluster = {
		name: 'hpc01',
		controller: 'slurmctld.hpc01.local',
		slurmVersion: '23.11.4',
		apiVersions: {
			scheduler: 'v0.0.39',
			accounting: 'v0.0.44',
		},
	};

	const nodesByState = nodes.reduce<Record<string, number>>((acc, n) => {
		const state = n.state[0];
		acc[state] = (acc[state] || 0) + 1;
		return acc;
	}, {});

	const jobsByState = jobs.reduce<Record<string, number>>((acc, j) => {
		const state = j.job_state[0];
		acc[state] = (acc[state] || 0) + 1;
		return acc;
	}, {});

	const totalCpus = nodes.reduce((s, n) => s + n.cpus, 0);
	const allocCpus = nodes.reduce((s, n) => s + n.alloc_cpus, 0);
	const totalMemMB = nodes.reduce((s, n) => s + n.real_memory, 0);
	const allocMemMB = nodes.reduce((s, n) => s + n.alloc_memory, 0);
	const totalDiskMB = nodes.reduce((s, n) => s + n.temporary_disk, 0);

	const architectures = [...new Set(nodes.map((n) => n.architecture))];
	const osList = [...new Set(nodes.map((n) => n.operating_system))];

	const allGres = nodes
		.filter((n) => n.gres)
		.map((n) => ({ node: n.name, gres: n.gres! }));

	const totalCpuSeconds = associations.reduce((s, a) => s + a.usage.elapsed_cpu_seconds, 0);
	const totalSubmitted = associations.reduce((s, a) => s + a.usage.submitted_jobs, 0);

	function stateColor(state: string): 'default' | 'secondary' | 'destructive' | 'outline' {
		switch (state) {
			case 'RUNNING': case 'ALLOCATED': return 'default';
			case 'IDLE': case 'COMPLETED': return 'secondary';
			case 'DOWN': case 'FAILED': case 'CANCELLED': return 'destructive';
			default: return 'outline';
		}
	}
</script>

<div class="space-y-6">
	<div>
		<h2 class="text-2xl font-bold tracking-tight">Clusters</h2>
		<p class="text-muted-foreground">Cluster overview and configuration</p>
	</div>

	<!-- Cluster identity -->
	<Card>
		<CardHeader>
			<div class="flex items-center justify-between">
				<CardTitle class="text-xl">{cluster.name}</CardTitle>
				<Badge variant="default">Online</Badge>
			</div>
			<CardDescription>{cluster.controller}</CardDescription>
		</CardHeader>
		<CardContent>
			<dl class="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-2 text-sm">
				<dt class="text-muted-foreground">Slurm Version</dt>
				<dd class="font-mono">{cluster.slurmVersion}</dd>
				<dt class="text-muted-foreground">Scheduler API</dt>
				<dd class="font-mono">{cluster.apiVersions.scheduler}</dd>
				<dt class="text-muted-foreground">Accounting API</dt>
				<dd class="font-mono">{cluster.apiVersions.accounting}</dd>
				<dt class="text-muted-foreground">Architectures</dt>
				<dd>{architectures.join(', ')}</dd>
				<dt class="text-muted-foreground">Operating Systems</dt>
				<dd>{osList.join(', ')}</dd>
			</dl>
		</CardContent>
	</Card>

	<!-- Resource summary -->
	<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
		<Card>
			<CardHeader class="pb-2">
				<CardTitle class="text-sm font-medium text-muted-foreground">Nodes</CardTitle>
			</CardHeader>
			<CardContent>
				<div class="text-3xl font-bold">{nodes.length}</div>
				<div class="flex gap-1 mt-2 flex-wrap">
					{#each Object.entries(nodesByState) as [state, count]}
						<Badge variant={stateColor(state)}>{state}: {count}</Badge>
					{/each}
				</div>
			</CardContent>
		</Card>

		<Card>
			<CardHeader class="pb-2">
				<CardTitle class="text-sm font-medium text-muted-foreground">CPUs</CardTitle>
			</CardHeader>
			<CardContent>
				<div class="text-3xl font-bold">{totalCpus}</div>
				<p class="text-xs text-muted-foreground mt-1">{allocCpus} allocated, {totalCpus - allocCpus} idle</p>
				<div class="mt-2 h-2 rounded-full bg-secondary">
					<div class="h-full rounded-full bg-primary" style="width: {(allocCpus / totalCpus) * 100}%"></div>
				</div>
			</CardContent>
		</Card>

		<Card>
			<CardHeader class="pb-2">
				<CardTitle class="text-sm font-medium text-muted-foreground">Memory</CardTitle>
			</CardHeader>
			<CardContent>
				<div class="text-3xl font-bold">{formatMemoryMB(totalMemMB)}</div>
				<p class="text-xs text-muted-foreground mt-1">{formatMemoryMB(allocMemMB)} allocated</p>
				<div class="mt-2 h-2 rounded-full bg-secondary">
					<div class="h-full rounded-full bg-primary" style="width: {(allocMemMB / totalMemMB) * 100}%"></div>
				</div>
			</CardContent>
		</Card>

		<Card>
			<CardHeader class="pb-2">
				<CardTitle class="text-sm font-medium text-muted-foreground">Temp Disk</CardTitle>
			</CardHeader>
			<CardContent>
				<div class="text-3xl font-bold">{formatMemoryMB(totalDiskMB)}</div>
				<p class="text-xs text-muted-foreground mt-1">across {nodes.length} nodes</p>
			</CardContent>
		</Card>
	</div>

	<!-- Jobs & partitions overview -->
	<div class="grid gap-4 md:grid-cols-2">
		<Card>
			<CardHeader>
				<CardTitle>Job Summary</CardTitle>
			</CardHeader>
			<CardContent>
				<dl class="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
					{#each Object.entries(jobsByState) as [state, count]}
						<dt><Badge variant={stateColor(state)}>{state}</Badge></dt>
						<dd class="font-medium">{count} job{count !== 1 ? 's' : ''}</dd>
					{/each}
				</dl>
			</CardContent>
		</Card>

		<Card>
			<CardHeader>
				<CardTitle>Partitions</CardTitle>
			</CardHeader>
			<CardContent>
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead>Name</TableHead>
							<TableHead>State</TableHead>
							<TableHead>Nodes</TableHead>
							<TableHead>CPUs</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{#each partitions as p}
							<TableRow>
								<TableCell class="font-medium">{p.name}</TableCell>
								<TableCell>
									<Badge variant={p.partition?.state?.[0] === 'UP' ? 'secondary' : 'destructive'}>
										{p.partition?.state?.[0] ?? '—'}
									</Badge>
								</TableCell>
								<TableCell>{p.nodes?.total ?? '—'}</TableCell>
								<TableCell>{p.cpus?.total ?? '—'}</TableCell>
							</TableRow>
						{/each}
					</TableBody>
				</Table>
			</CardContent>
		</Card>
	</div>

	<!-- GPUs and TRES -->
	<div class="grid gap-4 md:grid-cols-2">
		<Card>
			<CardHeader>
				<CardTitle>GPU Resources</CardTitle>
			</CardHeader>
			<CardContent>
				{#if allGres.length > 0}
					<Table>
						<TableHeader>
							<TableRow>
								<TableHead>Node</TableHead>
								<TableHead>GRES</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{#each allGres as g}
								<TableRow>
									<TableCell class="font-medium">{g.node}</TableCell>
									<TableCell class="font-mono text-sm">{g.gres}</TableCell>
								</TableRow>
							{/each}
						</TableBody>
					</Table>
				{:else}
					<p class="text-sm text-muted-foreground">No GPU resources configured</p>
				{/if}
			</CardContent>
		</Card>

		<Card>
			<CardHeader>
				<CardTitle>Trackable Resources</CardTitle>
			</CardHeader>
			<CardContent>
				<div class="flex gap-2 flex-wrap">
					{#each tres as t}
						<Badge variant="outline">{t.type}{t.name ? `:${t.name}` : ''}</Badge>
					{/each}
				</div>
			</CardContent>
		</Card>
	</div>

	<!-- Accounting summary -->
	<Card>
		<CardHeader>
			<CardTitle>Accounting Summary</CardTitle>
		</CardHeader>
		<CardContent>
			<dl class="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-2 text-sm">
				<dt class="text-muted-foreground">Accounts</dt>
				<dd class="font-medium">{accounts.length}</dd>
				<dt class="text-muted-foreground">Users</dt>
				<dd class="font-medium">{users.length}</dd>
				<dt class="text-muted-foreground">Associations</dt>
				<dd class="font-medium">{associations.length}</dd>
				<dt class="text-muted-foreground">Reservations</dt>
				<dd class="font-medium">{reservations.length}</dd>
				<dt class="text-muted-foreground">Total Jobs Submitted</dt>
				<dd class="font-medium">{totalSubmitted.toLocaleString()}</dd>
				<dt class="text-muted-foreground">Total CPU Time</dt>
				<dd class="font-medium">{formatCpuSeconds(totalCpuSeconds)}</dd>
			</dl>
		</CardContent>
	</Card>
</div>
