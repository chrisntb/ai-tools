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
	import { mockNodes } from '$lib/mock-data';
	import type { Node } from '$lib/types/slurm';

	function getStateVariant(state: string): 'default' | 'secondary' | 'outline' | 'destructive' {
		switch (state) {
			case 'IDLE':
				return 'default';
			case 'ALLOCATED':
				return 'secondary';
			case 'MIXED':
				return 'secondary';
			case 'DRAINING':
				return 'outline';
			case 'DRAINED':
				return 'outline';
			case 'DOWN':
				return 'destructive';
			default:
				return 'outline';
		}
	}

	function formatMemory(mb: number): string {
		if (mb >= 1024) {
			return `${(mb / 1024).toFixed(0)}G`;
		}
		return `${mb}M`;
	}
</script>

<div class="space-y-6">
	<div class="flex items-center justify-between">
		<div>
			<h2 class="text-2xl font-bold tracking-tight">Compute Nodes</h2>
			<p class="text-muted-foreground">Manage and monitor cluster compute nodes</p>
		</div>
		<Badge variant="outline">{mockNodes.length} total</Badge>
	</div>

	<Card>
		<CardHeader>
			<CardTitle>All Nodes</CardTitle>
		</CardHeader>
		<CardContent>
			<Table>
				<TableHeader>
					<TableRow>
						<TableHead>Name</TableHead>
						<TableHead>State</TableHead>
						<TableHead>CPUs</TableHead>
						<TableHead>Cores</TableHead>
						<TableHead>Memory</TableHead>
						<TableHead>CPU Load</TableHead>
						<TableHead>Partitions</TableHead>
						<TableHead>GRES</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{#each mockNodes as node}
						<TableRow>
							<TableCell class="font-medium">{node.name}</TableCell>
							<TableCell>
								<Badge variant={getStateVariant(node.state[0])}>
									{node.state[0]}
								</Badge>
								{#if node.state.length > 1}
									<span class="ml-1 text-xs text-muted-foreground">
										+{node.state.length - 1}
									</span>
								{/if}
							</TableCell>
							<TableCell>
								<span class="text-muted-foreground">{node.alloc_cpus}</span>/{node.cpus}
							</TableCell>
							<TableCell>
								<span class="text-muted-foreground">{node.alloc_cpus / 2}</span>/{node.cores}
							</TableCell>
							<TableCell>
								<span class="text-muted-foreground">{formatMemory(node.alloc_memory)}</span
								>/{formatMemory(node.real_memory)}
							</TableCell>
							<TableCell>
								<div class="flex items-center gap-2">
									<div class="h-2 w-16 rounded-full bg-muted">
										<div class="h-2 rounded-full bg-blue-500" style="width: {node.cpu_load}%"></div>
									</div>
									<span class="text-xs">{node.cpu_load}%</span>
								</div>
							</TableCell>
							<TableCell>
								<div class="flex flex-wrap gap-1">
									{#each node.partitions as partition}
										<Badge variant="secondary" class="text-xs">{partition}</Badge>
									{/each}
								</div>
							</TableCell>
							<TableCell class="text-muted-foreground">
								{node.gres || '-'}
							</TableCell>
						</TableRow>
					{/each}
				</TableBody>
			</Table>
		</CardContent>
	</Card>
</div>
