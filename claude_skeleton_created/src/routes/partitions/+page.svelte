<script lang="ts">
	import { Badge } from '$lib/components/ui/badge';
	import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '$lib/components/ui/card';
	import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '$lib/components/ui/table';
	import { partitions, formatMinutes, formatNoVal } from '$lib/data/mock';
</script>

<div class="space-y-6">
	<div>
		<h2 class="text-2xl font-bold tracking-tight">Partitions</h2>
		<p class="text-muted-foreground">Scheduler partitions — {partitions.length} configured</p>
	</div>

	<Table>
		<TableHeader>
			<TableRow>
				<TableHead>Name</TableHead>
				<TableHead>State</TableHead>
				<TableHead>Nodes</TableHead>
				<TableHead>Total CPUs</TableHead>
				<TableHead>Default Time</TableHead>
				<TableHead>Max Time</TableHead>
				<TableHead>Max Nodes</TableHead>
				<TableHead>QOS</TableHead>
				<TableHead>Priority</TableHead>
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
					<TableCell>
						<div class="text-sm">{p.nodes?.total ?? '—'}</div>
						<div class="text-xs text-muted-foreground font-mono">{p.nodes?.configured ?? ''}</div>
					</TableCell>
					<TableCell>{p.cpus?.total ?? '—'}</TableCell>
					<TableCell>{formatMinutes(p.defaults?.time)}</TableCell>
					<TableCell>{formatMinutes(p.maximums?.time)}</TableCell>
					<TableCell>{formatNoVal(p.maximums?.nodes)}</TableCell>
					<TableCell>
						{#if p.qos?.assigned}
							<Badge variant="outline">{p.qos.assigned}</Badge>
						{/if}
					</TableCell>
					<TableCell>
						{#if p.priority}
							<span class="text-sm">Tier {p.priority.tier}</span>
						{/if}
					</TableCell>
				</TableRow>
			{/each}
		</TableBody>
	</Table>

	<div class="grid gap-4 md:grid-cols-2">
		{#each partitions as p}
			<Card>
				<CardHeader class="pb-3">
					<div class="flex items-center justify-between">
						<CardTitle>{p.name}</CardTitle>
						<Badge variant={p.partition?.state?.[0] === 'UP' ? 'secondary' : 'destructive'}>
							{p.partition?.state?.[0] ?? '—'}
						</Badge>
					</div>
					<CardDescription>Cluster: {p.cluster}</CardDescription>
				</CardHeader>
				<CardContent>
					<dl class="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
						<dt class="text-muted-foreground">Nodes</dt>
						<dd>{p.nodes?.configured ?? '—'} ({p.nodes?.total ?? 0} total)</dd>
						<dt class="text-muted-foreground">Total CPUs</dt>
						<dd>{p.cpus?.total ?? '—'}</dd>
						<dt class="text-muted-foreground">Default Time</dt>
						<dd>{formatMinutes(p.defaults?.time)}</dd>
						<dt class="text-muted-foreground">Max Time</dt>
						<dd>{formatMinutes(p.maximums?.time)}</dd>
						<dt class="text-muted-foreground">Max Nodes</dt>
						<dd>{formatNoVal(p.maximums?.nodes)}</dd>
						{#if p.maximums?.cpus_per_node}
							<dt class="text-muted-foreground">Max CPUs/Node</dt>
							<dd>{formatNoVal(p.maximums.cpus_per_node)}</dd>
						{/if}
						<dt class="text-muted-foreground">Min Nodes</dt>
						<dd>{p.minimums?.nodes ?? '—'}</dd>
						{#if p.defaults?.memory_per_cpu}
							<dt class="text-muted-foreground">Mem/CPU</dt>
							<dd>{p.defaults.memory_per_cpu} MB</dd>
						{/if}
						<dt class="text-muted-foreground">QOS</dt>
						<dd>{p.qos?.assigned ?? '—'}{p.qos?.allowed ? ` (allowed: ${p.qos.allowed})` : ''}</dd>
						<dt class="text-muted-foreground">Priority</dt>
						<dd>Factor {p.priority?.job_factor ?? '—'}, Tier {p.priority?.tier ?? '—'}</dd>
					</dl>
					{#if p.tres?.configured}
						<div class="mt-2">
							<span class="text-xs text-muted-foreground">TRES: </span>
							<span class="text-xs font-mono">{p.tres.configured}</span>
						</div>
					{/if}
				</CardContent>
			</Card>
		{/each}
	</div>
</div>
