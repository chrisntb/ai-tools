<script lang="ts">
	import { Badge } from '$lib/components/ui/badge';
	import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '$lib/components/ui/card';
	import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '$lib/components/ui/table';
	import { jobs, formatEpoch, formatMinutes, formatNoVal } from '$lib/data/mock';

	function stateVariant(state: string): 'default' | 'secondary' | 'destructive' | 'outline' {
		switch (state) {
			case 'RUNNING': return 'default';
			case 'PENDING': return 'outline';
			case 'COMPLETED': return 'secondary';
			case 'FAILED': case 'CANCELLED': case 'TIMEOUT': case 'NODE_FAIL': return 'destructive';
			default: return 'outline';
		}
	}
</script>

<div class="space-y-6">
	<div>
		<h2 class="text-2xl font-bold tracking-tight">Jobs</h2>
		<p class="text-muted-foreground">Job queue and history — {jobs.length} jobs</p>
	</div>

	<Table>
		<TableHeader>
			<TableRow>
				<TableHead>Job ID</TableHead>
				<TableHead>Name</TableHead>
				<TableHead>User</TableHead>
				<TableHead>Account</TableHead>
				<TableHead>Partition</TableHead>
				<TableHead>State</TableHead>
				<TableHead>Nodes</TableHead>
				<TableHead>CPUs</TableHead>
				<TableHead>Time Limit</TableHead>
				<TableHead>Submit Time</TableHead>
			</TableRow>
		</TableHeader>
		<TableBody>
			{#each jobs as job}
				<TableRow>
					<TableCell class="font-mono font-medium">{job.job_id}</TableCell>
					<TableCell class="font-medium">{job.name}</TableCell>
					<TableCell>{job.user_name}</TableCell>
					<TableCell>{job.account}</TableCell>
					<TableCell><Badge variant="outline">{job.partition}</Badge></TableCell>
					<TableCell>
						<Badge variant={stateVariant(job.job_state[0])}>{job.job_state[0]}</Badge>
						{#if job.state_reason}
							<div class="text-xs text-muted-foreground mt-1">{job.state_reason}</div>
						{/if}
					</TableCell>
					<TableCell>{formatNoVal(job.node_count)}</TableCell>
					<TableCell>{formatNoVal(job.cpus)}</TableCell>
					<TableCell>{formatMinutes(job.time_limit)}</TableCell>
					<TableCell class="text-xs">{formatEpoch(job.submit_time)}</TableCell>
				</TableRow>
			{/each}
		</TableBody>
	</Table>

	<div class="grid gap-4 md:grid-cols-2">
		{#each jobs as job}
			<Card>
				<CardHeader class="pb-3">
					<div class="flex items-center justify-between">
						<CardTitle class="flex items-center gap-2">
							<span class="font-mono text-lg">{job.job_id}</span>
							<span>{job.name}</span>
						</CardTitle>
						<Badge variant={stateVariant(job.job_state[0])}>{job.job_state[0]}</Badge>
					</div>
					<CardDescription>{job.user_name}@{job.account} / {job.partition} ({job.qos ?? '—'})</CardDescription>
				</CardHeader>
				<CardContent>
					<dl class="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
						<dt class="text-muted-foreground">Cluster</dt>
						<dd>{job.cluster}</dd>
						<dt class="text-muted-foreground">Nodes</dt>
						<dd>{job.nodes ?? '—'} ({formatNoVal(job.node_count)})</dd>
						<dt class="text-muted-foreground">CPUs</dt>
						<dd>{formatNoVal(job.cpus)}</dd>
						<dt class="text-muted-foreground">Time Limit</dt>
						<dd>{formatMinutes(job.time_limit)}</dd>
						<dt class="text-muted-foreground">Priority</dt>
						<dd>{formatNoVal(job.priority)}</dd>
						<dt class="text-muted-foreground">Submit</dt>
						<dd>{formatEpoch(job.submit_time)}</dd>
						<dt class="text-muted-foreground">Start</dt>
						<dd>{formatEpoch(job.start_time)}</dd>
						<dt class="text-muted-foreground">End</dt>
						<dd>{formatEpoch(job.end_time)}</dd>
					</dl>
					{#if job.tres_req_str}
						<div class="mt-2">
							<span class="text-xs text-muted-foreground">TRES Requested: </span>
							<span class="text-xs font-mono">{job.tres_req_str}</span>
						</div>
					{/if}
					{#if job.command}
						<div class="mt-1">
							<span class="text-xs text-muted-foreground">Command: </span>
							<span class="text-xs font-mono break-all">{job.command}</span>
						</div>
					{/if}
					{#if job.dependency}
						<div class="mt-1">
							<span class="text-xs text-muted-foreground">Dependency: </span>
							<span class="text-xs font-mono">{job.dependency}</span>
						</div>
					{/if}
					{#if job.comment}
						<div class="mt-2 text-xs text-muted-foreground italic">{job.comment}</div>
					{/if}
					{#if job.exit_code}
						<div class="mt-2 text-sm">
							Exit: <Badge variant={job.exit_code.status[0] === 'SUCCESS' ? 'secondary' : 'destructive'}>{job.exit_code.status[0]}</Badge>
							{#if job.exit_code.return_code?.set}
								<span class="ml-1 font-mono">rc={job.exit_code.return_code.number}</span>
							{/if}
						</div>
					{/if}
				</CardContent>
			</Card>
		{/each}
	</div>
</div>
