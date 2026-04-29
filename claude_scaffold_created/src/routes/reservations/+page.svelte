<script lang="ts">
	import { reservations } from '$lib/mock-data';
	import { formatTimestamp } from '$lib/helpers';
	import * as Card from '$lib/components/ui/card/index.js';
	import * as Table from '$lib/components/ui/table/index.js';
	import { Badge } from '$lib/components/ui/badge/index.js';
	import { CalendarClock } from '@lucide/svelte';
</script>

<div class="space-y-6">
	<div>
		<h1 class="text-2xl font-bold">Reservations</h1>
		<p class="text-sm text-muted-foreground">
			{reservations.length} reservations in cluster hpc01
		</p>
	</div>

	<Card.Card>
		<Card.CardContent class="p-0">
			<Table.Table>
				<Table.TableHeader>
					<Table.TableRow>
						<Table.TableHead>Name</Table.TableHead>
						<Table.TableHead>Partition</Table.TableHead>
						<Table.TableHead>Nodes</Table.TableHead>
						<Table.TableHead class="text-right">Node Count</Table.TableHead>
						<Table.TableHead class="text-right">Cores</Table.TableHead>
						<Table.TableHead>Users</Table.TableHead>
						<Table.TableHead>Flags</Table.TableHead>
						<Table.TableHead>Start</Table.TableHead>
						<Table.TableHead>End</Table.TableHead>
						<Table.TableHead>TRES</Table.TableHead>
					</Table.TableRow>
				</Table.TableHeader>
				<Table.TableBody>
					{#each reservations as resv}
						<Table.TableRow>
							<Table.TableCell class="font-medium">
								<div class="flex items-center gap-2">
									<CalendarClock class="h-4 w-4 text-muted-foreground" />
									{resv.name}
								</div>
							</Table.TableCell>
							<Table.TableCell>
								{#if resv.partition}
									<Badge variant="outline" class="text-xs">{resv.partition}</Badge>
								{:else}
									-
								{/if}
							</Table.TableCell>
							<Table.TableCell class="font-mono text-xs">{resv.node_list ?? '-'}</Table.TableCell>
							<Table.TableCell class="text-right">{resv.node_count}</Table.TableCell>
							<Table.TableCell class="text-right">{resv.core_count ?? '-'}</Table.TableCell>
							<Table.TableCell class="text-xs">{resv.users || resv.accounts || '-'}</Table.TableCell>
							<Table.TableCell>
								<div class="flex flex-wrap gap-1">
									{#each resv.flags as flag}
										<Badge variant="outline" class="text-xs">{flag}</Badge>
									{/each}
								</div>
							</Table.TableCell>
							<Table.TableCell class="text-xs">{formatTimestamp(resv.start_time)}</Table.TableCell>
							<Table.TableCell class="text-xs">{formatTimestamp(resv.end_time)}</Table.TableCell>
							<Table.TableCell class="font-mono text-xs">{resv.tres ?? '-'}</Table.TableCell>
						</Table.TableRow>
					{/each}
					{#if reservations.length === 0}
						<Table.TableRow>
							<Table.TableCell colspan={10} class="text-center text-muted-foreground py-8">
								No reservations found
							</Table.TableCell>
						</Table.TableRow>
					{/if}
				</Table.TableBody>
			</Table.Table>
		</Card.CardContent>
	</Card.Card>
</div>
