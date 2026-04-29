<script lang="ts">
	import { Badge } from '$lib/components/ui/badge';
	import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '$lib/components/ui/card';
	import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '$lib/components/ui/table';
	import { users, formatCpuSeconds, formatNoVal } from '$lib/data/mock';
</script>

<div class="space-y-6">
	<div>
		<h2 class="text-2xl font-bold tracking-tight">Users</h2>
		<p class="text-muted-foreground">Accounting users (slurmdb) — {users.length} users</p>
	</div>

	<Table>
		<TableHeader>
			<TableRow>
				<TableHead>Name</TableHead>
				<TableHead>Default Account</TableHead>
				<TableHead>Admin Level</TableHead>
				<TableHead>Coordinator</TableHead>
				<TableHead>QOS</TableHead>
				<TableHead>Submitted Jobs</TableHead>
				<TableHead>CPU Usage</TableHead>
			</TableRow>
		</TableHeader>
		<TableBody>
			{#each users as user}
				{@const primaryAssoc = user.associations[0]}
				<TableRow>
					<TableCell class="font-medium">{user.name}</TableCell>
					<TableCell>{user.default_account}</TableCell>
					<TableCell>
						{#if user.admin_level !== 'none'}
							<Badge variant="default">{user.admin_level}</Badge>
						{:else}
							<span class="text-muted-foreground">none</span>
						{/if}
					</TableCell>
					<TableCell>
						{#if user.coordinators.length > 0}
							<Badge variant="secondary">yes</Badge>
						{:else}
							<span class="text-muted-foreground">no</span>
						{/if}
					</TableCell>
					<TableCell>
						<div class="flex gap-1 flex-wrap">
							{#each primaryAssoc?.qos ?? [] as q}
								<Badge variant="outline">{q}</Badge>
							{/each}
						</div>
					</TableCell>
					<TableCell>{primaryAssoc?.usage.submitted_jobs.toLocaleString() ?? '—'}</TableCell>
					<TableCell>{primaryAssoc ? formatCpuSeconds(primaryAssoc.usage.elapsed_cpu_seconds) : '—'}</TableCell>
				</TableRow>
			{/each}
		</TableBody>
	</Table>

	<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
		{#each users as user}
			{@const primaryAssoc = user.associations[0]}
			<Card>
				<CardHeader class="pb-3">
					<div class="flex items-center justify-between">
						<CardTitle>{user.name}</CardTitle>
						{#if user.admin_level !== 'none'}
							<Badge>{user.admin_level}</Badge>
						{/if}
					</div>
					<CardDescription>Account: {user.default_account}</CardDescription>
				</CardHeader>
				<CardContent>
					<dl class="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
						<dt class="text-muted-foreground">Default QOS</dt>
						<dd>{primaryAssoc?.default_qos ?? '—'}</dd>
						<dt class="text-muted-foreground">Shares</dt>
						<dd>{primaryAssoc?.shares_raw ?? '—'}</dd>
						<dt class="text-muted-foreground">Max Running</dt>
						<dd>{formatNoVal(primaryAssoc?.max.jobs.running)}</dd>
						<dt class="text-muted-foreground">Max Submitted</dt>
						<dd>{formatNoVal(primaryAssoc?.max.jobs.submitted)}</dd>
						<dt class="text-muted-foreground">Submitted Jobs</dt>
						<dd>{primaryAssoc?.usage.submitted_jobs.toLocaleString() ?? '—'}</dd>
						<dt class="text-muted-foreground">CPU Time</dt>
						<dd>{primaryAssoc ? formatCpuSeconds(primaryAssoc.usage.elapsed_cpu_seconds) : '—'}</dd>
					</dl>
					{#if user.flags.length > 0}
						<div class="flex gap-1 mt-3 flex-wrap">
							{#each user.flags as flag}
								<Badge variant="outline">{flag}</Badge>
							{/each}
						</div>
					{/if}
				</CardContent>
			</Card>
		{/each}
	</div>
</div>
