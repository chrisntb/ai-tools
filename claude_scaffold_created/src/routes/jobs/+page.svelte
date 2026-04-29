<script lang="ts">
	import { jobs } from '$lib/mock-data';
	import { stateColor, noValDisplay, formatMinutes, formatTimestamp } from '$lib/helpers';
	import * as Card from '$lib/components/ui/card/index.js';
	import * as Table from '$lib/components/ui/table/index.js';
	import * as Tabs from '$lib/components/ui/tabs/index.js';
	import { Badge } from '$lib/components/ui/badge/index.js';
	import { ListTodo } from '@lucide/svelte';

	let filter = $state('all');

	const filteredJobs = $derived(
		filter === 'all' ? jobs : jobs.filter((j) => j.job_state[0]?.toLowerCase() === filter)
	);

	const counts = {
		all: jobs.length,
		running: jobs.filter((j) => j.job_state[0] === 'RUNNING').length,
		pending: jobs.filter((j) => j.job_state[0] === 'PENDING').length,
		completed: jobs.filter((j) => j.job_state[0] === 'COMPLETED').length,
		failed: jobs.filter((j) => j.job_state[0] === 'FAILED').length,
		cancelled: jobs.filter((j) => j.job_state[0] === 'CANCELLED').length
	};
</script>

<div class="space-y-6">
	<div>
		<h1 class="text-2xl font-bold">Jobs</h1>
		<p class="text-sm text-muted-foreground">{jobs.length} jobs in cluster hpc01</p>
	</div>

	<Tabs.Tabs value={filter} onValueChange={(v) => (filter = v)}>
		<Tabs.TabsList>
			<Tabs.TabsTrigger value="all">All ({counts.all})</Tabs.TabsTrigger>
			<Tabs.TabsTrigger value="running">Running ({counts.running})</Tabs.TabsTrigger>
			<Tabs.TabsTrigger value="pending">Pending ({counts.pending})</Tabs.TabsTrigger>
			<Tabs.TabsTrigger value="completed">Completed ({counts.completed})</Tabs.TabsTrigger>
			<Tabs.TabsTrigger value="failed">Failed ({counts.failed})</Tabs.TabsTrigger>
			<Tabs.TabsTrigger value="cancelled">Cancelled ({counts.cancelled})</Tabs.TabsTrigger>
		</Tabs.TabsList>
	</Tabs.Tabs>

	<Card.Card>
		<Card.CardContent class="p-0">
			<Table.Table>
				<Table.TableHeader>
					<Table.TableRow>
						<Table.TableHead>Job ID</Table.TableHead>
						<Table.TableHead>Name</Table.TableHead>
						<Table.TableHead>User</Table.TableHead>
						<Table.TableHead>Account</Table.TableHead>
						<Table.TableHead>Partition</Table.TableHead>
						<Table.TableHead>State</Table.TableHead>
						<Table.TableHead class="text-right">CPUs</Table.TableHead>
						<Table.TableHead class="text-right">Nodes</Table.TableHead>
						<Table.TableHead>Time Limit</Table.TableHead>
						<Table.TableHead>Node(s)</Table.TableHead>
						<Table.TableHead>Submit Time</Table.TableHead>
					</Table.TableRow>
				</Table.TableHeader>
				<Table.TableBody>
					{#each filteredJobs as job}
						<Table.TableRow>
							<Table.TableCell class="font-mono font-medium">{job.job_id}</Table.TableCell>
							<Table.TableCell>
								<div class="flex items-center gap-2">
									<ListTodo class="h-4 w-4 text-muted-foreground" />
									{job.name}
								</div>
							</Table.TableCell>
							<Table.TableCell>{job.user_name}</Table.TableCell>
							<Table.TableCell>{job.account}</Table.TableCell>
							<Table.TableCell>
								<Badge variant="outline" class="text-xs">{job.partition}</Badge>
							</Table.TableCell>
							<Table.TableCell>
								<Badge variant={stateColor(job.job_state[0])}>
									{job.job_state[0]}
								</Badge>
								{#if job.state_reason}
									<div class="mt-0.5 text-xs text-muted-foreground">{job.state_reason}</div>
								{/if}
							</Table.TableCell>
							<Table.TableCell class="text-right">{noValDisplay(job.cpus)}</Table.TableCell>
							<Table.TableCell class="text-right">{noValDisplay(job.node_count)}</Table.TableCell>
							<Table.TableCell>
								{#if job.time_limit?.set}
									{formatMinutes(job.time_limit.number)}
								{:else}
									-
								{/if}
							</Table.TableCell>
							<Table.TableCell class="font-mono text-xs">{job.nodes ?? '-'}</Table.TableCell>
							<Table.TableCell class="text-xs">{formatTimestamp(job.submit_time)}</Table.TableCell>
						</Table.TableRow>
					{/each}
					{#if filteredJobs.length === 0}
						<Table.TableRow>
							<Table.TableCell colspan={11} class="text-center text-muted-foreground py-8">
								No jobs found
							</Table.TableCell>
						</Table.TableRow>
					{/if}
				</Table.TableBody>
			</Table.Table>
		</Card.CardContent>
	</Card.Card>
</div>
