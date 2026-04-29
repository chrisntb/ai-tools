<script lang="ts">
	import { nodes } from '$lib/mock-data';
	import { formatMemory, stateColor } from '$lib/helpers';
	import * as Card from '$lib/components/ui/card/index.js';
	import * as Table from '$lib/components/ui/table/index.js';
	import { Badge } from '$lib/components/ui/badge/index.js';
	import { Server } from '@lucide/svelte';
</script>

<div class="space-y-6">
	<div>
		<h1 class="text-2xl font-bold">Nodes</h1>
		<p class="text-sm text-muted-foreground">{nodes.length} nodes in cluster hpc01</p>
	</div>

	<Card.Card>
		<Card.CardContent class="p-0">
			<Table.Table>
				<Table.TableHeader>
					<Table.TableRow>
						<Table.TableHead>Name</Table.TableHead>
						<Table.TableHead>State</Table.TableHead>
						<Table.TableHead>Partitions</Table.TableHead>
						<Table.TableHead class="text-right">CPUs</Table.TableHead>
						<Table.TableHead class="text-right">Memory</Table.TableHead>
						<Table.TableHead class="text-right">CPU Load</Table.TableHead>
						<Table.TableHead>GRES</Table.TableHead>
						<Table.TableHead>Features</Table.TableHead>
						<Table.TableHead>Reason</Table.TableHead>
					</Table.TableRow>
				</Table.TableHeader>
				<Table.TableBody>
					{#each nodes as node}
						<Table.TableRow>
							<Table.TableCell class="font-medium">
								<div class="flex items-center gap-2">
									<Server class="h-4 w-4 text-muted-foreground" />
									<div>
										<div>{node.name}</div>
										<div class="text-xs text-muted-foreground">{node.address}</div>
									</div>
								</div>
							</Table.TableCell>
							<Table.TableCell>
								{#each node.state as s}
									<Badge variant={stateColor(s)}>{s}</Badge>
								{/each}
							</Table.TableCell>
							<Table.TableCell>
								<div class="flex flex-wrap gap-1">
									{#each node.partitions as p}
										<Badge variant="outline" class="text-xs">{p}</Badge>
									{/each}
								</div>
							</Table.TableCell>
							<Table.TableCell class="text-right">
								<div>{node.alloc_cpus} / {node.cpus}</div>
								<div class="mt-1 h-1.5 w-16 overflow-hidden rounded-full bg-secondary ml-auto">
									<div
										class="h-full rounded-full bg-primary"
										style="width: {node.cpus > 0 ? (node.alloc_cpus / node.cpus) * 100 : 0}%"
									></div>
								</div>
							</Table.TableCell>
							<Table.TableCell class="text-right">
								<div>{formatMemory(node.alloc_memory)} / {formatMemory(node.real_memory)}</div>
								<div class="mt-1 h-1.5 w-16 overflow-hidden rounded-full bg-secondary ml-auto">
									<div
										class="h-full rounded-full bg-primary"
										style="width: {node.real_memory > 0
											? (node.alloc_memory / node.real_memory) * 100
											: 0}%"
									></div>
								</div>
							</Table.TableCell>
							<Table.TableCell class="text-right">
								{node.cpu_load !== undefined ? `${node.cpu_load}%` : '-'}
							</Table.TableCell>
							<Table.TableCell>
								{#if node.gres}
									<span class="text-xs font-mono">{node.gres}</span>
								{:else}
									<span class="text-muted-foreground">-</span>
								{/if}
							</Table.TableCell>
							<Table.TableCell>
								<div class="flex flex-wrap gap-1">
									{#each node.features ?? [] as f}
										<Badge variant="secondary" class="text-xs">{f}</Badge>
									{/each}
								</div>
							</Table.TableCell>
							<Table.TableCell>
								{#if node.reason}
									<span class="text-xs text-destructive">{node.reason}</span>
								{:else}
									<span class="text-muted-foreground">-</span>
								{/if}
							</Table.TableCell>
						</Table.TableRow>
					{/each}
				</Table.TableBody>
			</Table.Table>
		</Card.CardContent>
	</Card.Card>
</div>
