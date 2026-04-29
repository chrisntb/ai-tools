<script lang="ts">
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Badge } from '$lib/components/ui/badge';
	import {
		Table,
		TableBody,
		TableCell,
		TableHead,
		TableHeader,
		TableRow
	} from '$lib/components/ui/table';
	import { mockJobs } from '$lib/mock-data';

	function getJobStateVariant(state: string): 'default' | 'secondary' | 'outline' | 'destructive' {
		switch (state) {
			case 'RUNNING':
				return 'default';
			case 'PENDING':
				return 'secondary';
			case 'COMPLETED':
				return 'outline';
			case 'FAILED':
				return 'destructive';
			case 'CANCELLED':
				return 'secondary';
			case 'SUSPENDED':
				return 'outline';
			default:
				return 'outline';
		}
	}

	function formatTime(epoch: number): string {
		if (!epoch || epoch === 0) return '-';
		return new Date(epoch * 1000).toLocaleString();
	}

	function formatTimeLimit(mins: number): string {
		const hours = Math.floor(mins / 60);
		const minutes = mins % 60;
		if (hours >= 24) {
			const days = Math.floor(hours / 24);
			return `${days}d ${hours % 24}h`;
		}
		return `${hours}h ${minutes}m`;
	}

	function getElapsedTime(startTime: number, endTime: number): string {
		if (!startTime || startTime === 0) return '-';
		const end = endTime && endTime !== 0 ? endTime : Math.floor(Date.now() / 1000);
		const elapsed = end - startTime;
		const hours = Math.floor(elapsed / 3600);
		const minutes = Math.floor((elapsed % 3600) / 60);
		if (hours >= 24) {
			const days = Math.floor(hours / 24);
			return `${days}d ${hours % 24}h`;
		}
		return `${hours}h ${minutes}m`;
	}
</script>

<div class="space-y-6">
	<div class="flex items-center justify-between">
		<div>
			<h2 class="text-2xl font-bold tracking-tight">Jobs</h2>
			<p class="text-muted-foreground">View and manage cluster jobs</p>
		</div>
		<Badge variant="outline">{mockJobs.length} total</Badge>
	</div>

	<Card>
		<CardHeader>
			<CardTitle>All Jobs</CardTitle>
		</CardHeader>
		<CardContent>
			<Table>
				<TableHeader>
					<TableRow>
						<TableHead>Job ID</TableHead>
						<TableHead>Name</TableHead>
						<TableHead>State</TableHead>
						<TableHead>User</TableHead>
						<TableHead>Partition</TableHead>
						<TableHead>Nodes</TableHead>
						<TableHead>CPUs</TableHead>
						<TableHead>Time</TableHead>
						<TableHead>Elapsed</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{#each mockJobs as job}
						<TableRow>
							<TableCell class="font-mono text-sm">{job.job_id}</TableCell>
							<TableCell class="font-medium">{job.name}</TableCell>
							<TableCell>
								<Badge variant={getJobStateVariant(job.job_state[0])}>
									{job.job_state[0]}
								</Badge>
							</TableCell>
							<TableCell>{job.user_name}</TableCell>
							<TableCell>
								<Badge variant="outline" class="text-xs">{job.partition}</Badge>
							</TableCell>
							<TableCell>{job.nodes || '-'}</TableCell>
							<TableCell>{job.cpus.number}</TableCell>
							<TableCell class="text-muted-foreground">
								{formatTimeLimit(job.time_limit.number)}
							</TableCell>
							<TableCell>
								{#if job.start_time.set && job.start_time.number > 0}
									{@const elapsed = getElapsedTime(
										job.start_time.number,
										job.end_time.number === 0 && !job.end_time.set ? 0 : job.end_time.number
									)}
									<span class:text-green-600={job.job_state[0] === 'RUNNING'}>
										{elapsed}
									</span>
								{:else}
									<span class="text-muted-foreground">-</span>
								{/if}
							</TableCell>
						</TableRow>
					{/each}
				</TableBody>
			</Table>
		</CardContent>
	</Card>
</div>
