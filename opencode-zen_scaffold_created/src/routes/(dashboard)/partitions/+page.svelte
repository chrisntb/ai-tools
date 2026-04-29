<script lang="ts">
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Badge } from '$lib/components/ui/badge';
	import {
		Table,
		TableBody,
		TableCell,
		TableHead,
		TableHeader,
		TableRow
	} from '$lib/components/ui/table';
	import { mockPartitions } from '$lib/mock-data';

	function formatTimeLimit(mins: number): string {
		const hours = Math.floor(mins / 60);
		const minutes = mins % 60;
		if (hours >= 24) {
			const days = Math.floor(hours / 24);
			return `${days}d ${hours % 24}h`;
		}
		return `${hours}h ${minutes}m`;
	}
</script>

<div class="space-y-6">
	<div class="flex items-center justify-between">
		<div>
			<h2 class="text-2xl font-bold tracking-tight">Partitions</h2>
			<p class="text-muted-foreground">Configure and manage scheduler partitions</p>
		</div>
		<Badge variant="outline">{mockPartitions.length} total</Badge>
	</div>

	<Card>
		<CardHeader>
			<CardTitle>All Partitions</CardTitle>
		</CardHeader>
		<CardContent>
			<Table>
				<TableHeader>
					<TableRow>
						<TableHead>Name</TableHead>
						<TableHead>State</TableHead>
						<TableHead>Nodes</TableHead>
						<TableHead>CPUs</TableHead>
						<TableHead>Default Time</TableHead>
						<TableHead>Max Time</TableHead>
						<TableHead>Max Nodes</TableHead>
						<TableHead>Priority</TableHead>
						<TableHead>QOS</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{#each mockPartitions as partition}
						<TableRow>
							<TableCell class="font-medium">{partition.name}</TableCell>
							<TableCell>
								<Badge variant={partition.partition.state[0] === 'UP' ? 'default' : 'destructive'}>
									{partition.partition.state[0]}
								</Badge>
							</TableCell>
							<TableCell>
								<span class="font-mono text-sm">{partition.nodes.total}</span>
							</TableCell>
							<TableCell>
								<span class="font-mono text-sm">{partition.cpus.total}</span>
							</TableCell>
							<TableCell class="text-muted-foreground">
								{partition.defaults.time ? formatTimeLimit(partition.defaults.time.number) : '-'}
							</TableCell>
							<TableCell class="text-muted-foreground">
								{partition.maximums.time ? formatTimeLimit(partition.maximums.time.number) : '-'}
							</TableCell>
							<TableCell>
								{partition.maximums.nodes?.number || '-'}
							</TableCell>
							<TableCell>
								<div class="flex items-center gap-2">
									<div class="h-2 w-12 rounded-full bg-muted">
										<div
											class="h-2 rounded-full bg-primary"
											style="width: {Math.min(partition.priority.job_factor, 100)}%"
										></div>
									</div>
									<span class="text-sm">{partition.priority.job_factor}</span>
								</div>
							</TableCell>
							<TableCell>
								<Badge variant="outline" class="text-xs">
									{partition.qos.assigned || 'default'}
								</Badge>
							</TableCell>
						</TableRow>
					{/each}
				</TableBody>
			</Table>
		</CardContent>
	</Card>

	<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
		{#each mockPartitions as partition}
			<Card>
				<CardHeader class="pb-2">
					<div class="flex items-center justify-between">
						<CardTitle class="text-lg">{partition.name}</CardTitle>
						<Badge variant={partition.partition.state[0] === 'UP' ? 'default' : 'destructive'}>
							{partition.partition.state[0]}
						</Badge>
					</div>
				</CardHeader>
				<CardContent class="space-y-3">
					<div class="flex justify-between text-sm">
						<span class="text-muted-foreground">Nodes</span>
						<span class="font-medium">{partition.nodes.total}</span>
					</div>
					<div class="flex justify-between text-sm">
						<span class="text-muted-foreground">Total CPUs</span>
						<span class="font-medium">{partition.cpus.total}</span>
					</div>
					<div class="flex justify-between text-sm">
						<span class="text-muted-foreground">Min Memory/CPU</span>
						<span class="font-medium">
							{partition.defaults.memory_per_cpu ? `${partition.defaults.memory_per_cpu}M` : '-'}
						</span>
					</div>
					<div class="flex justify-between text-sm">
						<span class="text-muted-foreground">TRES</span>
						<span class="font-mono text-xs">{partition.tres.configured || '-'}</span>
					</div>
				</CardContent>
			</Card>
		{/each}
	</div>
</div>
