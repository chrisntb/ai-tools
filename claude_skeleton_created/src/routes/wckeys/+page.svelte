<script lang="ts">
	import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '$lib/components/ui/card';
	import { Badge } from '$lib/components/ui/badge';
	import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '$lib/components/ui/table';
	import { wckeys, formatCpuSeconds } from '$lib/data/mock';

	const uniqueKeys = [...new Set(wckeys.map((w) => w.name))];

	const keyStats = uniqueKeys.map((name) => {
		const entries = wckeys.filter((w) => w.name === name);
		return {
			name,
			users: entries.map((e) => e.user),
			totalJobs: entries.reduce((s, e) => s + e.accounting.submitted_jobs, 0),
			totalCpuSeconds: entries.reduce((s, e) => s + e.accounting.elapsed_cpu_seconds, 0),
		};
	});
</script>

<div class="space-y-6">
	<div>
		<h2 class="text-2xl font-bold tracking-tight">Workload Characterization Keys</h2>
		<p class="text-muted-foreground">WC Keys track workload by project or grant — {wckeys.length} entries across {uniqueKeys.length} keys</p>
	</div>

	<Table>
		<TableHeader>
			<TableRow>
				<TableHead>Key</TableHead>
				<TableHead>User</TableHead>
				<TableHead>Cluster</TableHead>
				<TableHead>Submitted Jobs</TableHead>
				<TableHead>CPU Time</TableHead>
			</TableRow>
		</TableHeader>
		<TableBody>
			{#each wckeys as wc}
				<TableRow>
					<TableCell class="font-medium font-mono">{wc.name}</TableCell>
					<TableCell>{wc.user}</TableCell>
					<TableCell>{wc.cluster}</TableCell>
					<TableCell>{wc.accounting.submitted_jobs.toLocaleString()}</TableCell>
					<TableCell>{formatCpuSeconds(wc.accounting.elapsed_cpu_seconds)}</TableCell>
				</TableRow>
			{/each}
		</TableBody>
	</Table>

	<h3 class="text-lg font-semibold">By Key</h3>
	<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
		{#each keyStats as stat}
			<Card>
				<CardHeader class="pb-3">
					<CardTitle class="font-mono text-base">{stat.name}</CardTitle>
					<CardDescription>{stat.users.length} user{stat.users.length > 1 ? 's' : ''}</CardDescription>
				</CardHeader>
				<CardContent>
					<dl class="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
						<dt class="text-muted-foreground">Users</dt>
						<dd>
							<div class="flex gap-1 flex-wrap">
								{#each stat.users as user}
									<Badge variant="secondary">{user}</Badge>
								{/each}
							</div>
						</dd>
						<dt class="text-muted-foreground">Submitted Jobs</dt>
						<dd class="font-medium">{stat.totalJobs.toLocaleString()}</dd>
						<dt class="text-muted-foreground">CPU Time</dt>
						<dd class="font-medium">{formatCpuSeconds(stat.totalCpuSeconds)}</dd>
					</dl>
				</CardContent>
			</Card>
		{/each}
	</div>
</div>
