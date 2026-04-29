<script lang="ts">
	import { Badge } from '$lib/components/ui/badge';
	import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '$lib/components/ui/card';
	import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '$lib/components/ui/table';
	import { reservations, formatEpoch } from '$lib/data/mock';
</script>

<div class="space-y-6">
	<div>
		<h2 class="text-2xl font-bold tracking-tight">Reservations</h2>
		<p class="text-muted-foreground">Resource reservations — {reservations.length} active</p>
	</div>

	<Table>
		<TableHeader>
			<TableRow>
				<TableHead>Name</TableHead>
				<TableHead>Partition</TableHead>
				<TableHead>Nodes</TableHead>
				<TableHead>Cores</TableHead>
				<TableHead>Users</TableHead>
				<TableHead>Flags</TableHead>
				<TableHead>Start</TableHead>
				<TableHead>End</TableHead>
			</TableRow>
		</TableHeader>
		<TableBody>
			{#each reservations as r}
				<TableRow>
					<TableCell class="font-medium">{r.name}</TableCell>
					<TableCell>{r.partition ?? '—'}</TableCell>
					<TableCell>
						<div class="text-sm">{r.node_count}</div>
						<div class="text-xs text-muted-foreground font-mono">{r.node_list ?? ''}</div>
					</TableCell>
					<TableCell>{r.core_count ?? '—'}</TableCell>
					<TableCell class="text-sm">{r.users ?? '—'}</TableCell>
					<TableCell>
						<div class="flex gap-1 flex-wrap">
							{#each r.flags as flag}
								<Badge variant="outline">{flag}</Badge>
							{/each}
						</div>
					</TableCell>
					<TableCell class="text-xs">{formatEpoch(r.start_time)}</TableCell>
					<TableCell class="text-xs">{formatEpoch(r.end_time)}</TableCell>
				</TableRow>
			{/each}
		</TableBody>
	</Table>

	<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
		{#each reservations as r}
			<Card>
				<CardHeader class="pb-3">
					<CardTitle>{r.name}</CardTitle>
					<CardDescription>Partition: {r.partition ?? '—'}</CardDescription>
				</CardHeader>
				<CardContent>
					<dl class="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
						<dt class="text-muted-foreground">Nodes</dt>
						<dd>{r.node_list ?? '—'} ({r.node_count})</dd>
						<dt class="text-muted-foreground">Cores</dt>
						<dd>{r.core_count ?? '—'}</dd>
						<dt class="text-muted-foreground">Users</dt>
						<dd>{r.users ?? '—'}</dd>
						{#if r.accounts}
							<dt class="text-muted-foreground">Accounts</dt>
							<dd>{r.accounts}</dd>
						{/if}
						<dt class="text-muted-foreground">Start</dt>
						<dd>{formatEpoch(r.start_time)}</dd>
						<dt class="text-muted-foreground">End</dt>
						<dd>{formatEpoch(r.end_time)}</dd>
					</dl>
					{#if r.tres}
						<div class="mt-2">
							<span class="text-xs text-muted-foreground">TRES: </span>
							<span class="text-xs font-mono">{r.tres}</span>
						</div>
					{/if}
					<div class="flex gap-1 mt-3 flex-wrap">
						{#each r.flags as flag}
							<Badge variant="outline">{flag}</Badge>
						{/each}
					</div>
				</CardContent>
			</Card>
		{/each}
	</div>
</div>
