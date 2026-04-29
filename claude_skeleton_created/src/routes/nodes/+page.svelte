<script lang="ts">
	import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '$lib/components/ui/card';
	import { Badge } from '$lib/components/ui/badge';
	import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '$lib/components/ui/table';
	import { nodes, formatEpoch, formatMemoryMB } from '$lib/data/mock';

	function stateVariant(state: string): 'default' | 'secondary' | 'destructive' | 'outline' {
		switch (state) {
			case 'ALLOCATED': return 'default';
			case 'IDLE': return 'secondary';
			case 'MIXED': return 'outline';
			case 'DOWN': case 'DRAINING': case 'DRAINED': return 'destructive';
			default: return 'outline';
		}
	}
</script>

<div class="space-y-6">
	<div>
		<h2 class="text-2xl font-bold tracking-tight">Nodes</h2>
		<p class="text-muted-foreground">Cluster compute nodes — {nodes.length} total</p>
	</div>

	<Table>
		<TableHeader>
			<TableRow>
				<TableHead>Name</TableHead>
				<TableHead>State</TableHead>
				<TableHead>Arch</TableHead>
				<TableHead>CPUs</TableHead>
				<TableHead>Memory</TableHead>
				<TableHead>Load</TableHead>
				<TableHead>GRES</TableHead>
				<TableHead>Partitions</TableHead>
				<TableHead>Features</TableHead>
			</TableRow>
		</TableHeader>
		<TableBody>
			{#each nodes as node}
				<TableRow>
					<TableCell class="font-medium">{node.name}</TableCell>
					<TableCell>
						<div class="flex flex-col gap-1">
							{#each node.state as s}
								<Badge variant={stateVariant(s)}>{s}</Badge>
							{/each}
							{#if node.reason}
								<span class="text-xs text-muted-foreground">{node.reason}</span>
							{/if}
						</div>
					</TableCell>
					<TableCell>{node.architecture}</TableCell>
					<TableCell>
						<div class="text-sm">{node.alloc_cpus}/{node.cpus}</div>
						<div class="text-xs text-muted-foreground">{node.alloc_idle_cpus} idle</div>
					</TableCell>
					<TableCell>
						<div class="text-sm">{formatMemoryMB(node.alloc_memory)}/{formatMemoryMB(node.real_memory)}</div>
					</TableCell>
					<TableCell>
						{#if node.cpu_load !== undefined}
							<span class="text-sm">{node.cpu_load}%</span>
						{:else}
							<span class="text-muted-foreground">—</span>
						{/if}
					</TableCell>
					<TableCell>
						{#if node.gres}
							<span class="text-xs font-mono">{node.gres}</span>
						{:else}
							<span class="text-muted-foreground">—</span>
						{/if}
					</TableCell>
					<TableCell>
						<div class="flex gap-1 flex-wrap">
							{#each node.partitions as p}
								<Badge variant="outline">{p}</Badge>
							{/each}
						</div>
					</TableCell>
					<TableCell>
						<div class="flex gap-1 flex-wrap">
							{#each node.features ?? [] as f}
								<Badge variant="secondary">{f}</Badge>
							{/each}
						</div>
					</TableCell>
				</TableRow>
			{/each}
		</TableBody>
	</Table>

	<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
		{#each nodes as node}
			<Card>
				<CardHeader class="pb-3">
					<div class="flex items-center justify-between">
						<CardTitle>{node.name}</CardTitle>
						<Badge variant={stateVariant(node.state[0])}>{node.state[0]}</Badge>
					</div>
					<CardDescription>{node.hostname} ({node.address})</CardDescription>
				</CardHeader>
				<CardContent>
					<dl class="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
						<dt class="text-muted-foreground">OS</dt>
						<dd>{node.operating_system}</dd>
						<dt class="text-muted-foreground">Architecture</dt>
						<dd>{node.architecture}</dd>
						<dt class="text-muted-foreground">Sockets/Cores/Threads</dt>
						<dd>{node.sockets}/{node.cores}/{node.threads}</dd>
						<dt class="text-muted-foreground">Boot Time</dt>
						<dd>{formatEpoch(node.boot_time)}</dd>
						<dt class="text-muted-foreground">Last Busy</dt>
						<dd>{formatEpoch(node.last_busy)}</dd>
						<dt class="text-muted-foreground">Temp Disk</dt>
						<dd>{formatMemoryMB(node.temporary_disk)}</dd>
						<dt class="text-muted-foreground">Version</dt>
						<dd>{node.version ?? '—'}</dd>
					</dl>
					{#if node.reason}
						<div class="mt-3 text-sm p-2 rounded bg-destructive/10 text-destructive">
							{node.reason} (set by {node.reason_set_by_user})
						</div>
					{/if}
				</CardContent>
			</Card>
		{/each}
	</div>
</div>
