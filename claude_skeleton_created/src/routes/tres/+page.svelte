<script lang="ts">
	import { Badge } from '$lib/components/ui/badge';
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '$lib/components/ui/table';
	import { tres } from '$lib/data/mock';

	const typeGroups = tres.reduce<Record<string, typeof tres>>((acc, t) => {
		(acc[t.type] ??= []).push(t);
		return acc;
	}, {});
</script>

<div class="space-y-6">
	<div>
		<h2 class="text-2xl font-bold tracking-tight">TRES</h2>
		<p class="text-muted-foreground">Trackable resources (slurmdb) — {tres.length} types configured</p>
	</div>

	<Table>
		<TableHeader>
			<TableRow>
				<TableHead>ID</TableHead>
				<TableHead>Type</TableHead>
				<TableHead>Name</TableHead>
			</TableRow>
		</TableHeader>
		<TableBody>
			{#each tres as t}
				<TableRow>
					<TableCell class="font-mono">{t.id}</TableCell>
					<TableCell><Badge variant="outline">{t.type}</Badge></TableCell>
					<TableCell>{t.name || '(default)'}</TableCell>
				</TableRow>
			{/each}
		</TableBody>
	</Table>

	<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
		{#each Object.entries(typeGroups) as [type, items]}
			<Card>
				<CardHeader class="pb-3">
					<CardTitle class="flex items-center gap-2">
						<Badge variant="default">{type}</Badge>
						<span class="text-muted-foreground text-sm font-normal">{items.length} resource{items.length > 1 ? 's' : ''}</span>
					</CardTitle>
				</CardHeader>
				<CardContent>
					<div class="space-y-2">
						{#each items as t}
							<div class="flex items-center justify-between text-sm border-b pb-1 last:border-0">
								<span class="font-mono">ID {t.id}</span>
								<span>{t.name || '(default)'}</span>
							</div>
						{/each}
					</div>
				</CardContent>
			</Card>
		{/each}
	</div>
</div>
