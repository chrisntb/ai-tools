<script lang="ts">
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Badge } from '$lib/components/ui/badge';
	import { nodes, jobs, partitions, reservations, accounts, users } from '$lib/data/mock';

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
	const totalMemGB = nodes.reduce((s, n) => s + n.real_memory, 0) / 1024;
	const allocMemGB = nodes.reduce((s, n) => s + n.alloc_memory, 0) / 1024;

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
	<h2 class="text-2xl font-bold tracking-tight">Dashboard</h2>

	<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
		<Card>
			<CardHeader class="pb-2">
				<CardTitle class="text-sm font-medium text-muted-foreground">Total Nodes</CardTitle>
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
				<CardTitle class="text-sm font-medium text-muted-foreground">Active Jobs</CardTitle>
			</CardHeader>
			<CardContent>
				<div class="text-3xl font-bold">{jobs.length}</div>
				<div class="flex gap-1 mt-2 flex-wrap">
					{#each Object.entries(jobsByState) as [state, count]}
						<Badge variant={stateColor(state)}>{state}: {count}</Badge>
					{/each}
				</div>
			</CardContent>
		</Card>

		<Card>
			<CardHeader class="pb-2">
				<CardTitle class="text-sm font-medium text-muted-foreground">CPU Utilization</CardTitle>
			</CardHeader>
			<CardContent>
				<div class="text-3xl font-bold">{Math.round((allocCpus / totalCpus) * 100)}%</div>
				<p class="text-xs text-muted-foreground mt-1">{allocCpus} / {totalCpus} CPUs allocated</p>
				<div class="mt-2 h-2 rounded-full bg-secondary">
					<div class="h-full rounded-full bg-primary" style="width: {(allocCpus / totalCpus) * 100}%"></div>
				</div>
			</CardContent>
		</Card>

		<Card>
			<CardHeader class="pb-2">
				<CardTitle class="text-sm font-medium text-muted-foreground">Memory Utilization</CardTitle>
			</CardHeader>
			<CardContent>
				<div class="text-3xl font-bold">{Math.round((allocMemGB / totalMemGB) * 100)}%</div>
				<p class="text-xs text-muted-foreground mt-1">{allocMemGB} / {totalMemGB} GB allocated</p>
				<div class="mt-2 h-2 rounded-full bg-secondary">
					<div class="h-full rounded-full bg-primary" style="width: {(allocMemGB / totalMemGB) * 100}%"></div>
				</div>
			</CardContent>
		</Card>
	</div>

	<div class="grid gap-4 md:grid-cols-2">
		<Card>
			<CardHeader>
				<CardTitle>Partitions</CardTitle>
			</CardHeader>
			<CardContent>
				<div class="space-y-3">
					{#each partitions as p}
						<div class="flex items-center justify-between">
							<div>
								<span class="font-medium">{p.name}</span>
								<span class="text-xs text-muted-foreground ml-2">{p.nodes?.total ?? 0} nodes, {p.cpus?.total ?? 0} CPUs</span>
							</div>
							<Badge variant={p.partition?.state?.[0] === 'UP' ? 'secondary' : 'destructive'}>
								{p.partition?.state?.[0] ?? 'UNKNOWN'}
							</Badge>
						</div>
					{/each}
				</div>
			</CardContent>
		</Card>

		<Card>
			<CardHeader>
				<CardTitle>Reservations</CardTitle>
			</CardHeader>
			<CardContent>
				<div class="space-y-3">
					{#each reservations as r}
						<div class="flex items-center justify-between">
							<div>
								<span class="font-medium">{r.name}</span>
								<span class="text-xs text-muted-foreground ml-2">{r.node_count} nodes</span>
							</div>
							<div class="flex gap-1">
								{#each r.flags as flag}
									<Badge variant="outline">{flag}</Badge>
								{/each}
							</div>
						</div>
					{/each}
				</div>
			</CardContent>
		</Card>
	</div>

	<div class="grid gap-4 md:grid-cols-2">
		<Card>
			<CardHeader>
				<CardTitle>Accounts ({accounts.length})</CardTitle>
			</CardHeader>
			<CardContent>
				<div class="space-y-2">
					{#each accounts as acct}
						<div class="flex items-center justify-between text-sm">
							<span class="font-medium">{acct.name}</span>
							<span class="text-muted-foreground">{acct.description}</span>
						</div>
					{/each}
				</div>
			</CardContent>
		</Card>

		<Card>
			<CardHeader>
				<CardTitle>Users ({users.length})</CardTitle>
			</CardHeader>
			<CardContent>
				<div class="space-y-2">
					{#each users as u}
						<div class="flex items-center justify-between text-sm">
							<span class="font-medium">{u.name}</span>
							<div class="flex gap-1 items-center">
								<span class="text-muted-foreground">{u.default_account}</span>
								{#if u.admin_level !== 'none'}
									<Badge variant="outline">{u.admin_level}</Badge>
								{/if}
							</div>
						</div>
					{/each}
				</div>
			</CardContent>
		</Card>
	</div>
</div>
