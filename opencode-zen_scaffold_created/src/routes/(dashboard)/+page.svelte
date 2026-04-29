<script lang="ts">
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Badge } from '$lib/components/ui/badge';
	import { Separator } from '$lib/components/ui/separator';
	import { Server, Activity, Clock, CheckCircle2, XCircle, AlertTriangle } from '@lucide/svelte';
	import { getClusterStats, mockJobs, mockNodes, mockPartitions } from '$lib/mock-data';

	const stats = getClusterStats();
	const recentJobs = mockJobs.slice(0, 4);
	const criticalNodes = mockNodes.filter(
		(n) => n.state.includes('DOWN') || n.state.includes('DRAINING')
	);

	function formatTime(epoch: number): string {
		if (epoch === 0) return 'N/A';
		return new Date(epoch * 1000).toLocaleString();
	}

	function getJobStateColor(state: string): string {
		switch (state) {
			case 'RUNNING':
				return 'bg-green-500';
			case 'PENDING':
				return 'bg-yellow-500';
			case 'COMPLETED':
				return 'bg-blue-500';
			case 'FAILED':
				return 'bg-red-500';
			case 'CANCELLED':
				return 'bg-gray-500';
			default:
				return 'bg-gray-400';
		}
	}

	function getNodeStateColor(state: string): string {
		switch (state) {
			case 'IDLE':
				return 'bg-green-500';
			case 'ALLOCATED':
				return 'bg-blue-500';
			case 'MIXED':
				return 'bg-cyan-500';
			case 'DRAINING':
				return 'bg-orange-500';
			case 'DRAINED':
				return 'bg-orange-400';
			case 'DOWN':
				return 'bg-red-500';
			default:
				return 'bg-gray-400';
		}
	}
</script>

<div class="space-y-6">
	<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-sm font-medium">Total Nodes</CardTitle>
				<Server class="h-4 w-4 text-muted-foreground" />
			</CardHeader>
			<CardContent>
				<div class="text-2xl font-bold">{stats.totalNodes}</div>
				<p class="text-xs text-muted-foreground">
					<span class="text-green-600 dark:text-green-400">{stats.idleNodes} idle</span>
				</p>
			</CardContent>
		</Card>

		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-sm font-medium">Active Jobs</CardTitle>
				<Activity class="h-4 w-4 text-muted-foreground" />
			</CardHeader>
			<CardContent>
				<div class="text-2xl font-bold">{stats.runningJobs}</div>
				<p class="text-xs text-muted-foreground">
					<span class="text-yellow-600 dark:text-yellow-400">{stats.pendingJobs} pending</span>
				</p>
			</CardContent>
		</Card>

		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-sm font-medium">Job Status</CardTitle>
				<Clock class="h-4 w-4 text-muted-foreground" />
			</CardHeader>
			<CardContent>
				<div class="flex gap-2">
					<div class="flex items-center gap-1">
						<CheckCircle2 class="h-3 w-3 text-green-500" />
						<span class="text-sm">{stats.completedJobs}</span>
					</div>
					<div class="flex items-center gap-1">
						<XCircle class="h-3 w-3 text-red-500" />
						<span class="text-sm">{stats.failedJobs}</span>
					</div>
				</div>
			</CardContent>
		</Card>

		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-sm font-medium">Node Health</CardTitle>
				<AlertTriangle class="h-4 w-4 text-muted-foreground" />
			</CardHeader>
			<CardContent>
				<div class="text-2xl font-bold">{stats.allocatedNodes}</div>
				<p class="text-xs text-muted-foreground">
					allocated of {stats.totalNodes}
				</p>
			</CardContent>
		</Card>
	</div>

	<div class="grid gap-4 md:grid-cols-2">
		<Card>
			<CardHeader>
				<CardTitle>Recent Jobs</CardTitle>
			</CardHeader>
			<CardContent>
				<div class="space-y-4">
					{#each recentJobs as job}
						<div class="flex items-center justify-between">
							<div class="space-y-1">
								<div class="flex items-center gap-2">
									<span class="font-medium">{job.name}</span>
									<div class={`h-2 w-2 rounded-full ${getJobStateColor(job.job_state[0])}`}></div>
								</div>
								<p class="text-xs text-muted-foreground">
									{job.user_name} · {job.partition} · Job #{job.job_id}
								</p>
							</div>
							<Badge variant="outline">{job.job_state[0]}</Badge>
						</div>
						{#if job !== recentJobs[recentJobs.length - 1]}
							<Separator />
						{/if}
					{/each}
				</div>
			</CardContent>
		</Card>

		<Card>
			<CardHeader>
				<CardTitle>Partitions</CardTitle>
			</CardHeader>
			<CardContent>
				<div class="space-y-4">
					{#each mockPartitions as partition}
						<div class="flex items-center justify-between">
							<div class="space-y-1">
								<div class="font-medium">{partition.name}</div>
								<p class="text-xs text-muted-foreground">
									{partition.nodes.total} nodes · {partition.cpus.total} CPUs
								</p>
							</div>
							<Badge variant={partition.partition.state[0] === 'UP' ? 'default' : 'destructive'}>
								{partition.partition.state[0]}
							</Badge>
						</div>
						{#if partition !== mockPartitions[mockPartitions.length - 1]}
							<Separator />
						{/if}
					{/each}
				</div>
			</CardContent>
		</Card>
	</div>

	{#if criticalNodes.length > 0}
		<Card class="border-red-200 dark:border-red-900">
			<CardHeader>
				<CardTitle class="flex items-center gap-2 text-red-600 dark:text-red-400">
					<AlertTriangle class="h-5 w-5" />
					Attention Required
				</CardTitle>
			</CardHeader>
			<CardContent>
				<div class="space-y-3">
					{#each criticalNodes as node}
						<div
							class="flex items-center justify-between rounded-lg bg-red-50 p-3 dark:bg-red-950/30"
						>
							<div class="flex items-center gap-3">
								<div class={`h-3 w-3 rounded-full ${getNodeStateColor(node.state[0])}`}></div>
								<div>
									<div class="font-medium">{node.name}</div>
									<div class="text-xs text-muted-foreground">
										{node.reason || 'No reason provided'}
									</div>
								</div>
							</div>
							<Badge variant="destructive">{node.state[0]}</Badge>
						</div>
					{/each}
				</div>
			</CardContent>
		</Card>
	{/if}

	<Card>
		<CardHeader>
			<CardTitle>Resource Utilization</CardTitle>
		</CardHeader>
		<CardContent>
			<div class="grid gap-6 md:grid-cols-3">
				<div class="space-y-2">
					<div class="flex justify-between text-sm">
						<span>CPU Allocation</span>
						<span class="font-medium"
							>{Math.round((stats.allocatedNodes / stats.totalNodes) * 100)}%</span
						>
					</div>
					<div class="h-2 w-full rounded-full bg-muted">
						<div
							class="h-2 rounded-full bg-blue-500 transition-all"
							style="width: {(stats.allocatedNodes / stats.totalNodes) * 100}%"
						></div>
					</div>
				</div>
				<div class="space-y-2">
					<div class="flex justify-between text-sm">
						<span>Memory Usage</span>
						<span class="font-medium">67%</span>
					</div>
					<div class="h-2 w-full rounded-full bg-muted">
						<div class="h-2 w-2/3 rounded-full bg-purple-500"></div>
					</div>
				</div>
				<div class="space-y-2">
					<div class="flex justify-between text-sm">
						<span>GPU Utilization</span>
						<span class="font-medium">75%</span>
					</div>
					<div class="h-2 w-full rounded-full bg-muted">
						<div class="h-2 w-3/4 rounded-full bg-green-500"></div>
					</div>
				</div>
			</div>
		</CardContent>
	</Card>
</div>
