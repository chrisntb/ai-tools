<script lang="ts">
	import { Badge } from '$lib/components/ui/badge';
	import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '$lib/components/ui/card';
	import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '$lib/components/ui/table';
	import { accounts, formatCpuSeconds, formatNoVal } from '$lib/data/mock';
</script>

<div class="space-y-6">
	<div>
		<h2 class="text-2xl font-bold tracking-tight">Accounts</h2>
		<p class="text-muted-foreground">Accounting accounts (slurmdb) — {accounts.length} accounts</p>
	</div>

	<Table>
		<TableHeader>
			<TableRow>
				<TableHead>Name</TableHead>
				<TableHead>Description</TableHead>
				<TableHead>Organization</TableHead>
				<TableHead>Coordinators</TableHead>
				<TableHead>Shares</TableHead>
				<TableHead>QOS</TableHead>
				<TableHead>Submitted Jobs</TableHead>
				<TableHead>CPU Usage</TableHead>
			</TableRow>
		</TableHeader>
		<TableBody>
			{#each accounts as acct}
				{@const rootAssoc = acct.associations.find(a => a.user === '')}
				<TableRow>
					<TableCell class="font-medium">{acct.name}</TableCell>
					<TableCell class="text-muted-foreground">{acct.description ?? '—'}</TableCell>
					<TableCell>{acct.organization ?? '—'}</TableCell>
					<TableCell>
						<div class="flex gap-1 flex-wrap">
							{#each acct.coordinators as c}
								<Badge variant={c.direct ? 'default' : 'secondary'}>{c.name}</Badge>
							{/each}
							{#if acct.coordinators.length === 0}
								<span class="text-muted-foreground">—</span>
							{/if}
						</div>
					</TableCell>
					<TableCell>{rootAssoc?.shares_raw ?? '—'}</TableCell>
					<TableCell>
						<div class="flex gap-1 flex-wrap">
							{#each rootAssoc?.qos ?? [] as q}
								<Badge variant="outline">{q}</Badge>
							{/each}
						</div>
					</TableCell>
					<TableCell>{rootAssoc?.usage.submitted_jobs.toLocaleString() ?? '—'}</TableCell>
					<TableCell>{rootAssoc ? formatCpuSeconds(rootAssoc.usage.elapsed_cpu_seconds) : '—'}</TableCell>
				</TableRow>
			{/each}
		</TableBody>
	</Table>

	<div class="grid gap-4 md:grid-cols-2">
		{#each accounts as acct}
			<Card>
				<CardHeader class="pb-3">
					<CardTitle>{acct.name}</CardTitle>
					<CardDescription>{acct.description} — {acct.organization}</CardDescription>
				</CardHeader>
				<CardContent>
					<div class="space-y-3">
						{#if acct.coordinators.length > 0}
							<div>
								<span class="text-sm text-muted-foreground">Coordinators: </span>
								{#each acct.coordinators as c}
									<Badge variant={c.direct ? 'default' : 'secondary'} class="mr-1">{c.name}{c.direct ? ' (direct)' : ''}</Badge>
								{/each}
							</div>
						{/if}
						<div class="text-sm font-medium">Associations</div>
						{#each acct.associations as assoc}
							<div class="border rounded-lg p-3 text-sm space-y-1">
								<div class="flex items-center justify-between">
									<span class="font-medium">{assoc.user || '(account-level)'}</span>
									<Badge variant="outline">ID: {assoc.id}</Badge>
								</div>
								<dl class="grid grid-cols-2 gap-x-4 gap-y-1">
									<dt class="text-muted-foreground">Default QOS</dt>
									<dd>{assoc.default_qos}</dd>
									<dt class="text-muted-foreground">Shares</dt>
									<dd>{assoc.shares_raw}</dd>
									<dt class="text-muted-foreground">Max Running</dt>
									<dd>{formatNoVal(assoc.max.jobs.running)}</dd>
									<dt class="text-muted-foreground">Max Submitted</dt>
									<dd>{formatNoVal(assoc.max.jobs.submitted)}</dd>
									<dt class="text-muted-foreground">Submitted Jobs</dt>
									<dd>{assoc.usage.submitted_jobs.toLocaleString()}</dd>
									<dt class="text-muted-foreground">CPU Time</dt>
									<dd>{formatCpuSeconds(assoc.usage.elapsed_cpu_seconds)}</dd>
								</dl>
								<div class="flex gap-1 flex-wrap">
									{#each assoc.qos as q}
										<Badge variant="outline">{q}</Badge>
									{/each}
								</div>
							</div>
						{/each}
					</div>
				</CardContent>
			</Card>
		{/each}
	</div>
</div>
