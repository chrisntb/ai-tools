<script lang="ts">
	import { tres } from '$lib/mock-data';
	import * as Card from '$lib/components/ui/card/index.js';
	import * as Table from '$lib/components/ui/table/index.js';
	import { Badge } from '$lib/components/ui/badge/index.js';
	import { Blocks } from '@lucide/svelte';

	const grouped = tres.reduce(
		(acc, t) => {
			if (!acc[t.type]) acc[t.type] = [];
			acc[t.type].push(t);
			return acc;
		},
		{} as Record<string, typeof tres>
	);

	function typeBadgeVariant(type: string): 'default' | 'secondary' | 'outline' | 'destructive' {
		switch (type) {
			case 'cpu':
			case 'mem':
			case 'node':
				return 'default';
			case 'gres':
				return 'outline';
			case 'license':
				return 'secondary';
			default:
				return 'secondary';
		}
	}
</script>

<div class="space-y-6">
	<div>
		<h1 class="text-2xl font-bold">Trackable Resources (TRES)</h1>
		<p class="text-sm text-muted-foreground">
			{tres.length} trackable resource types configured in the accounting database
		</p>
	</div>

	<Card.Card>
		<Card.CardContent class="p-0">
			<Table.Table>
				<Table.TableHeader>
					<Table.TableRow>
						<Table.TableHead class="w-20">ID</Table.TableHead>
						<Table.TableHead>Type</Table.TableHead>
						<Table.TableHead>Name</Table.TableHead>
						<Table.TableHead>Display</Table.TableHead>
					</Table.TableRow>
				</Table.TableHeader>
				<Table.TableBody>
					{#each tres as t}
						<Table.TableRow>
							<Table.TableCell class="font-mono">{t.id}</Table.TableCell>
							<Table.TableCell>
								<Badge variant={typeBadgeVariant(t.type)}>{t.type}</Badge>
							</Table.TableCell>
							<Table.TableCell>
								{#if t.name}
									<span class="font-mono text-sm">{t.name}</span>
								{:else}
									<span class="text-muted-foreground italic">default</span>
								{/if}
							</Table.TableCell>
							<Table.TableCell class="font-mono text-sm text-muted-foreground">
								{t.type}{t.name ? `/${t.name}` : ''}
							</Table.TableCell>
						</Table.TableRow>
					{/each}
				</Table.TableBody>
			</Table.Table>
		</Card.CardContent>
	</Card.Card>

	<h2 class="text-lg font-semibold">By Type</h2>

	<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
		{#each Object.entries(grouped) as [type, items]}
			<Card.Card>
				<Card.CardHeader>
					<Card.CardTitle class="flex items-center gap-2 text-base">
						<Blocks class="h-4 w-4" />
						<Badge variant={typeBadgeVariant(type)}>{type}</Badge>
						<span class="text-muted-foreground text-sm font-normal">({items.length})</span>
					</Card.CardTitle>
				</Card.CardHeader>
				<Card.CardContent>
					<div class="space-y-2">
						{#each items as t}
							<div class="flex items-center justify-between text-sm">
								<span class="font-mono">
									{t.name || '(default)'}
								</span>
								<span class="text-xs text-muted-foreground">ID {t.id}</span>
							</div>
						{/each}
					</div>
				</Card.CardContent>
			</Card.Card>
		{/each}
	</div>
</div>
