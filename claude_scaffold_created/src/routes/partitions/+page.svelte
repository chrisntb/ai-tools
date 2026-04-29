<script lang="ts">
	import { partitions } from '$lib/mock-data';
	import { formatMemory, formatMinutes, noValDisplay } from '$lib/helpers';
	import * as Card from '$lib/components/ui/card/index.js';
	import { Badge } from '$lib/components/ui/badge/index.js';
	import { Separator } from '$lib/components/ui/separator/index.js';
	import { Layers } from '@lucide/svelte';
</script>

<div class="space-y-6">
	<div>
		<h1 class="text-2xl font-bold">Partitions</h1>
		<p class="text-sm text-muted-foreground">{partitions.length} partitions in cluster hpc01</p>
	</div>

	<div class="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
		{#each partitions as partition}
			<Card.Card>
				<Card.CardHeader class="flex flex-row items-center justify-between">
					<div class="flex items-center gap-2">
						<Layers class="h-5 w-5 text-muted-foreground" />
						<Card.CardTitle>{partition.name}</Card.CardTitle>
					</div>
					<Badge variant={partition.partition.state[0] === 'UP' ? 'default' : 'destructive'}>
						{partition.partition.state[0]}
					</Badge>
				</Card.CardHeader>
				<Card.CardContent class="space-y-4">
					<div class="grid grid-cols-2 gap-y-2 text-sm">
						<div class="text-muted-foreground">Nodes</div>
						<div class="text-right font-medium">{partition.nodes.total}</div>

						<div class="text-muted-foreground">Node Range</div>
						<div class="text-right font-mono text-xs">{partition.nodes.configured}</div>

						<div class="text-muted-foreground">Total CPUs</div>
						<div class="text-right font-medium">{partition.cpus.total}</div>
					</div>

					<Separator />

					<div class="grid grid-cols-2 gap-y-2 text-sm">
						<div class="text-muted-foreground">Default Time</div>
						<div class="text-right">
							{#if partition.defaults?.time?.set}
								{formatMinutes(partition.defaults.time.number)}
							{:else}
								-
							{/if}
						</div>

						<div class="text-muted-foreground">Max Time</div>
						<div class="text-right">
							{#if partition.maximums?.time?.set}
								{formatMinutes(partition.maximums.time.number)}
							{:else}
								-
							{/if}
						</div>

						<div class="text-muted-foreground">Max Nodes</div>
						<div class="text-right">{noValDisplay(partition.maximums?.nodes)}</div>

						<div class="text-muted-foreground">Default Mem/CPU</div>
						<div class="text-right">
							{partition.defaults?.memory_per_cpu
								? formatMemory(partition.defaults.memory_per_cpu)
								: '-'}
						</div>
					</div>

					{#if partition.tres?.configured}
						<Separator />
						<div class="text-sm">
							<div class="text-muted-foreground mb-1">TRES</div>
							<div class="font-mono text-xs">{partition.tres.configured}</div>
						</div>
					{/if}

					{#if partition.qos?.assigned}
						<div class="text-sm">
							<div class="text-muted-foreground mb-1">QOS</div>
							<Badge variant="outline" class="text-xs">{partition.qos.assigned}</Badge>
						</div>
					{/if}
				</Card.CardContent>
			</Card.Card>
		{/each}
	</div>
</div>
