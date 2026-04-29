<script lang="ts">
	import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '$lib/components/ui/card';
	import { Badge } from '$lib/components/ui/badge';
	import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '$lib/components/ui/table';
	import { qosEntries, formatMinutes, formatNoVal } from '$lib/data/mock';
</script>

<div class="space-y-6">
	<div>
		<h2 class="text-2xl font-bold tracking-tight">Quality of Service</h2>
		<p class="text-muted-foreground">QoS policies control job scheduling priority and resource limits — {qosEntries.length} configured</p>
	</div>

	<Table>
		<TableHeader>
			<TableRow>
				<TableHead>Name</TableHead>
				<TableHead>Priority</TableHead>
				<TableHead>Max Jobs/User</TableHead>
				<TableHead>Max Submit/User</TableHead>
				<TableHead>Max Wall Clock</TableHead>
				<TableHead>Max Nodes/Job</TableHead>
				<TableHead>Grp Jobs</TableHead>
				<TableHead>Preempt</TableHead>
				<TableHead>Flags</TableHead>
			</TableRow>
		</TableHeader>
		<TableBody>
			{#each qosEntries as qos}
				<TableRow>
					<TableCell class="font-medium">{qos.name}</TableCell>
					<TableCell>
						<span class="font-mono">{qos.priority}</span>
					</TableCell>
					<TableCell>{formatNoVal(qos.limits.max_jobs_per_user)}</TableCell>
					<TableCell>{formatNoVal(qos.limits.max_submit_jobs_per_user)}</TableCell>
					<TableCell>{formatMinutes(qos.limits.max_wall_clock)}</TableCell>
					<TableCell>{formatNoVal(qos.limits.max_nodes_per_job)}</TableCell>
					<TableCell>{formatNoVal(qos.grp_jobs)}</TableCell>
					<TableCell>
						{#if qos.preempt_list.length > 0}
							<div class="flex gap-1 flex-wrap">
								{#each qos.preempt_list as p}
									<Badge variant="destructive">{p}</Badge>
								{/each}
							</div>
						{:else}
							<span class="text-muted-foreground">—</span>
						{/if}
					</TableCell>
					<TableCell>
						<div class="flex gap-1 flex-wrap">
							{#each qos.flags as flag}
								<Badge variant="outline">{flag}</Badge>
							{/each}
							{#if qos.flags.length === 0}
								<span class="text-muted-foreground">—</span>
							{/if}
						</div>
					</TableCell>
				</TableRow>
			{/each}
		</TableBody>
	</Table>

	<div class="grid gap-4 md:grid-cols-2">
		{#each qosEntries as qos}
			<Card>
				<CardHeader class="pb-3">
					<div class="flex items-center justify-between">
						<CardTitle>{qos.name}</CardTitle>
						<Badge variant="default">Priority: {qos.priority}</Badge>
					</div>
					<CardDescription>{qos.description}</CardDescription>
				</CardHeader>
				<CardContent>
					<div class="space-y-4">
						<div>
							<h4 class="text-sm font-medium mb-2">Per-User Limits</h4>
							<dl class="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
								<dt class="text-muted-foreground">Max Running Jobs</dt>
								<dd>{formatNoVal(qos.limits.max_jobs_per_user)}</dd>
								<dt class="text-muted-foreground">Max Submitted Jobs</dt>
								<dd>{formatNoVal(qos.limits.max_submit_jobs_per_user)}</dd>
								<dt class="text-muted-foreground">Max Wall Clock</dt>
								<dd>{formatMinutes(qos.limits.max_wall_clock)}</dd>
								<dt class="text-muted-foreground">Max Nodes/Job</dt>
								<dd>{formatNoVal(qos.limits.max_nodes_per_job)}</dd>
							</dl>
						</div>

						<div>
							<h4 class="text-sm font-medium mb-2">TRES Limits</h4>
							<dl class="grid grid-cols-1 gap-y-1 text-sm">
								<dt class="text-muted-foreground">Max TRES/Job</dt>
								<dd class="font-mono text-xs">{qos.limits.max_tres_per_job}</dd>
								<dt class="text-muted-foreground">Max TRES/User</dt>
								<dd class="font-mono text-xs">{qos.limits.max_tres_per_user}</dd>
								<dt class="text-muted-foreground">Min TRES/Job</dt>
								<dd class="font-mono text-xs">{qos.limits.min_tres_per_job}</dd>
							</dl>
						</div>

						<div>
							<h4 class="text-sm font-medium mb-2">Group Limits</h4>
							<dl class="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
								<dt class="text-muted-foreground">Grp Jobs</dt>
								<dd>{formatNoVal(qos.grp_jobs)}</dd>
								<dt class="text-muted-foreground">Grp Submit Jobs</dt>
								<dd>{formatNoVal(qos.grp_submit_jobs)}</dd>
								<dt class="text-muted-foreground">Grp TRES</dt>
								<dd class="font-mono text-xs">{qos.grp_tres}</dd>
							</dl>
						</div>

						<div>
							<h4 class="text-sm font-medium mb-2">Preemption</h4>
							<dl class="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
								<dt class="text-muted-foreground">Mode</dt>
								<dd>{qos.preempt_mode}</dd>
								<dt class="text-muted-foreground">Can Preempt</dt>
								<dd>
									{#if qos.preempt_list.length > 0}
										<div class="flex gap-1 flex-wrap">
											{#each qos.preempt_list as p}
												<Badge variant="destructive">{p}</Badge>
											{/each}
										</div>
									{:else}
										<span class="text-muted-foreground">none</span>
									{/if}
								</dd>
							</dl>
						</div>

						{#if qos.flags.length > 0}
							<div class="flex gap-1 flex-wrap">
								{#each qos.flags as flag}
									<Badge variant="outline">{flag}</Badge>
								{/each}
							</div>
						{/if}
					</div>
				</CardContent>
			</Card>
		{/each}
	</div>
</div>
