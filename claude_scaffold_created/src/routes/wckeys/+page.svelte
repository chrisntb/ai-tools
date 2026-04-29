<script lang="ts">
	import { wckeys } from '$lib/mock-data';
	import * as Card from '$lib/components/ui/card/index.js';
	import * as Table from '$lib/components/ui/table/index.js';
	import { Badge } from '$lib/components/ui/badge/index.js';
	import { KeyRound } from '@lucide/svelte';

	const grouped = wckeys.reduce(
		(acc, wk) => {
			if (!acc[wk.name]) acc[wk.name] = [];
			acc[wk.name].push(wk);
			return acc;
		},
		{} as Record<string, typeof wckeys>
	);
</script>

<div class="space-y-6">
	<div>
		<h1 class="text-2xl font-bold">Workload Characterization Keys</h1>
		<p class="text-sm text-muted-foreground">
			{wckeys.length} WCKey assignments across {Object.keys(grouped).length} keys
		</p>
	</div>

	<Card.Card>
		<Card.CardContent class="p-0">
			<Table.Table>
				<Table.TableHeader>
					<Table.TableRow>
						<Table.TableHead>WCKey</Table.TableHead>
						<Table.TableHead>Cluster</Table.TableHead>
						<Table.TableHead>User</Table.TableHead>
						<Table.TableHead>Flags</Table.TableHead>
					</Table.TableRow>
				</Table.TableHeader>
				<Table.TableBody>
					{#each wckeys as wk}
						<Table.TableRow>
							<Table.TableCell class="font-medium">
								<div class="flex items-center gap-2">
									<KeyRound class="h-4 w-4 text-muted-foreground" />
									{wk.name}
								</div>
							</Table.TableCell>
							<Table.TableCell>{wk.cluster}</Table.TableCell>
							<Table.TableCell>
								<Badge variant="secondary" class="text-xs">{wk.user}</Badge>
							</Table.TableCell>
							<Table.TableCell>
								{#if wk.flags.length > 0}
									<div class="flex flex-wrap gap-1">
										{#each wk.flags as flag}
											<Badge variant="outline" class="text-xs">{flag}</Badge>
										{/each}
									</div>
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

	<h2 class="text-lg font-semibold">Keys by Name</h2>

	<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
		{#each Object.entries(grouped) as [name, entries]}
			<Card.Card>
				<Card.CardHeader>
					<Card.CardTitle class="flex items-center gap-2 text-base">
						<KeyRound class="h-4 w-4" />
						{name}
					</Card.CardTitle>
					<Card.CardDescription>
						{entries.length} user{entries.length !== 1 ? 's' : ''} &middot; {entries[0].cluster}
					</Card.CardDescription>
				</Card.CardHeader>
				<Card.CardContent>
					<div class="flex flex-wrap gap-1">
						{#each entries as entry}
							<Badge variant="secondary">{entry.user}</Badge>
						{/each}
					</div>
				</Card.CardContent>
			</Card.Card>
		{/each}
	</div>
</div>
