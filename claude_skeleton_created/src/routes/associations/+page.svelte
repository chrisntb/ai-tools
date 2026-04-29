<script lang="ts">
	import { Badge } from '$lib/components/ui/badge';
	import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '$lib/components/ui/card';
	import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '$lib/components/ui/table';
	import { associations, formatCpuSeconds, formatNoVal } from '$lib/data/mock';
</script>

<div class="space-y-6">
	<div>
		<h2 class="text-2xl font-bold tracking-tight">Associations</h2>
		<p class="text-muted-foreground">User-account associations (slurmdb) — {associations.length} total</p>
	</div>

	<Table>
		<TableHeader>
			<TableRow>
				<TableHead>ID</TableHead>
				<TableHead>Account</TableHead>
				<TableHead>User</TableHead>
				<TableHead>Parent</TableHead>
				<TableHead>Default QOS</TableHead>
				<TableHead>QOS</TableHead>
				<TableHead>Shares</TableHead>
				<TableHead>Max Running</TableHead>
				<TableHead>Submitted</TableHead>
				<TableHead>CPU Time</TableHead>
			</TableRow>
		</TableHeader>
		<TableBody>
			{#each associations as assoc}
				<TableRow>
					<TableCell class="font-mono">{assoc.id}</TableCell>
					<TableCell class="font-medium">{assoc.account}</TableCell>
					<TableCell>{assoc.user || '(account)'}</TableCell>
					<TableCell class="text-muted-foreground">{assoc.parent_account || '—'}</TableCell>
					<TableCell><Badge variant="outline">{assoc.default_qos}</Badge></TableCell>
					<TableCell>
						<div class="flex gap-1 flex-wrap">
							{#each assoc.qos as q}
								<Badge variant="secondary">{q}</Badge>
							{/each}
						</div>
					</TableCell>
					<TableCell>{assoc.shares_raw}</TableCell>
					<TableCell>{formatNoVal(assoc.max.jobs.running)}</TableCell>
					<TableCell>{assoc.usage.submitted_jobs.toLocaleString()}</TableCell>
					<TableCell>{formatCpuSeconds(assoc.usage.elapsed_cpu_seconds)}</TableCell>
				</TableRow>
			{/each}
		</TableBody>
	</Table>

	<div class="grid gap-4 md:grid-cols-2">
		{#each associations as assoc}
			<Card>
				<CardHeader class="pb-3">
					<div class="flex items-center justify-between">
						<CardTitle>{assoc.account}{assoc.user ? ` / ${assoc.user}` : ''}</CardTitle>
						<Badge variant="outline">ID: {assoc.id}</Badge>
					</div>
					<CardDescription>
						Cluster: {assoc.cluster} | Parent: {assoc.parent_account || 'none'}
						{#if assoc.is_default} | <Badge variant="secondary">default</Badge>{/if}
					</CardDescription>
				</CardHeader>
				<CardContent>
					<dl class="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
						<dt class="text-muted-foreground">Default QOS</dt>
						<dd>{assoc.default_qos}</dd>
						<dt class="text-muted-foreground">Shares</dt>
						<dd>{assoc.shares_raw}</dd>
						<dt class="text-muted-foreground">Max Running Jobs</dt>
						<dd>{formatNoVal(assoc.max.jobs.running)}</dd>
						<dt class="text-muted-foreground">Max Submitted Jobs</dt>
						<dd>{formatNoVal(assoc.max.jobs.submitted)}</dd>
						<dt class="text-muted-foreground">Max Wall Clock</dt>
						<dd>{formatNoVal(assoc.max.wall_clock)}{assoc.max.wall_clock.set ? ' min' : ''}</dd>
						<dt class="text-muted-foreground">Submitted Jobs</dt>
						<dd>{assoc.usage.submitted_jobs.toLocaleString()}</dd>
						<dt class="text-muted-foreground">CPU Time</dt>
						<dd>{formatCpuSeconds(assoc.usage.elapsed_cpu_seconds)}</dd>
					</dl>
					<div class="flex gap-1 mt-3 flex-wrap">
						{#each assoc.qos as q}
							<Badge variant="outline">{q}</Badge>
						{/each}
					</div>
					{#if assoc.comment}
						<div class="mt-2 text-xs text-muted-foreground italic">{assoc.comment}</div>
					{/if}
				</CardContent>
			</Card>
		{/each}
	</div>
</div>
