<script lang="ts">
	import { nodes, jobs, partitions } from '$lib/mock-data';
	import * as Card from '$lib/components/ui/card/index.js';
	import * as Table from '$lib/components/ui/table/index.js';
	import { Badge } from '$lib/components/ui/badge/index.js';
	import { Separator } from '$lib/components/ui/separator/index.js';
	import { Activity, HeartPulse, Clock, Gauge, Server, Cpu } from '@lucide/svelte';

	const now = new Date();
	const bootTime = new Date(now.getTime() - 12 * 24 * 60 * 60 * 1000);

	const diag = {
		server_thread_count: 10,
		jobs_submitted: 4821,
		jobs_started: 4650,
		jobs_completed: 4312,
		jobs_cancelled: 187,
		jobs_failed: 151,
		schedule_cycle_last: 82,
		schedule_cycle_mean: 65,
		schedule_cycle_max: 310,
		schedule_cycle_count: 18742,
		backfill_cycle_last: 245,
		backfill_cycle_mean: 198,
		backfill_cycle_count: 3120,
		backfill_last_depth: 500,
		backfill_last_depth_try: 120,
		rpcs_processed: 284910,
		agent_queue_size: 0,
		agent_thread_count: 3,
		dbd_agent_queue_size: 0
	};

	const controllers = [
		{
			hostname: 'slurmctl01',
			mode: 'primary',
			pinged: true,
			latency_ms: 2
		},
		{
			hostname: 'slurmctl02',
			mode: 'backup',
			pinged: true,
			latency_ms: 4
		}
	];

	const rpcStats = [
		{ type: 'REQUEST_NODE_INFO', count: 48210, avg_time_us: 120, total_time_us: 5785200 },
		{ type: 'REQUEST_JOB_INFO', count: 62340, avg_time_us: 95, total_time_us: 5922300 },
		{ type: 'REQUEST_SUBMIT_BATCH_JOB', count: 4821, avg_time_us: 850, total_time_us: 4097850 },
		{ type: 'REQUEST_PARTITION_INFO', count: 31200, avg_time_us: 45, total_time_us: 1404000 },
		{ type: 'REQUEST_JOB_STEP_INFO', count: 28100, avg_time_us: 65, total_time_us: 1826500 },
		{ type: 'REQUEST_CANCEL_JOB', count: 187, avg_time_us: 320, total_time_us: 59840 },
		{ type: 'REQUEST_COMPLETE_BATCH_SCRIPT', count: 4312, avg_time_us: 280, total_time_us: 1207360 },
		{ type: 'REQUEST_UPDATE_NODE', count: 52, avg_time_us: 510, total_time_us: 26520 }
	];

	const rpcUserStats = [
		{ user: 'root', count: 95200, avg_time_us: 85, total_time_us: 8092000 },
		{ user: 'slurm', count: 82100, avg_time_us: 110, total_time_us: 9031000 },
		{ user: 'alice', count: 34500, avg_time_us: 95, total_time_us: 3277500 },
		{ user: 'bob', count: 28900, avg_time_us: 90, total_time_us: 2601000 },
		{ user: 'carol', count: 18200, avg_time_us: 105, total_time_us: 1911000 },
		{ user: 'dave', count: 14100, avg_time_us: 88, total_time_us: 1240800 },
		{ user: 'eve', count: 11910, avg_time_us: 92, total_time_us: 1095720 }
	];

	const uptimeMs = now.getTime() - bootTime.getTime();
	const uptimeDays = Math.floor(uptimeMs / (1000 * 60 * 60 * 24));
	const uptimeHours = Math.floor((uptimeMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
</script>

<div class="space-y-6">
	<div>
		<h1 class="text-2xl font-bold">Diagnostics</h1>
		<p class="text-sm text-muted-foreground">Slurm controller statistics and health</p>
	</div>

	<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
		<Card.Card>
			<Card.CardHeader class="flex flex-row items-center justify-between pb-2">
				<Card.CardTitle class="text-sm font-medium">Controller</Card.CardTitle>
				<HeartPulse class="h-4 w-4 text-muted-foreground" />
			</Card.CardHeader>
			<Card.CardContent>
				<div class="flex items-center gap-2">
					<div class="h-2.5 w-2.5 rounded-full bg-green-500"></div>
					<span class="text-2xl font-bold">Healthy</span>
				</div>
				<p class="text-xs text-muted-foreground">
					Uptime: {uptimeDays}d {uptimeHours}h
				</p>
			</Card.CardContent>
		</Card.Card>

		<Card.Card>
			<Card.CardHeader class="flex flex-row items-center justify-between pb-2">
				<Card.CardTitle class="text-sm font-medium">Schedule Cycle</Card.CardTitle>
				<Clock class="h-4 w-4 text-muted-foreground" />
			</Card.CardHeader>
			<Card.CardContent>
				<div class="text-2xl font-bold">{diag.schedule_cycle_last} ms</div>
				<p class="text-xs text-muted-foreground">
					Mean: {diag.schedule_cycle_mean} ms &middot; Max: {diag.schedule_cycle_max} ms
				</p>
			</Card.CardContent>
		</Card.Card>

		<Card.Card>
			<Card.CardHeader class="flex flex-row items-center justify-between pb-2">
				<Card.CardTitle class="text-sm font-medium">RPCs Processed</Card.CardTitle>
				<Gauge class="h-4 w-4 text-muted-foreground" />
			</Card.CardHeader>
			<Card.CardContent>
				<div class="text-2xl font-bold">{diag.rpcs_processed.toLocaleString()}</div>
				<p class="text-xs text-muted-foreground">
					Threads: {diag.server_thread_count} &middot; Agent queue: {diag.agent_queue_size}
				</p>
			</Card.CardContent>
		</Card.Card>

		<Card.Card>
			<Card.CardHeader class="flex flex-row items-center justify-between pb-2">
				<Card.CardTitle class="text-sm font-medium">Backfill</Card.CardTitle>
				<Activity class="h-4 w-4 text-muted-foreground" />
			</Card.CardHeader>
			<Card.CardContent>
				<div class="text-2xl font-bold">{diag.backfill_cycle_last} ms</div>
				<p class="text-xs text-muted-foreground">
					Mean: {diag.backfill_cycle_mean} ms &middot; Depth: {diag.backfill_last_depth}
				</p>
			</Card.CardContent>
		</Card.Card>
	</div>

	<div class="grid gap-4 lg:grid-cols-2">
		<Card.Card>
			<Card.CardHeader>
				<Card.CardTitle class="flex items-center gap-2">
					<Server class="h-4 w-4" />
					Controllers
				</Card.CardTitle>
			</Card.CardHeader>
			<Card.CardContent>
				<div class="space-y-3">
					{#each controllers as ctrl}
						<div class="flex items-center justify-between rounded-md border p-3">
							<div class="flex items-center gap-3">
								<div class="h-2.5 w-2.5 rounded-full {ctrl.pinged ? 'bg-green-500' : 'bg-red-500'}"></div>
								<div>
									<div class="font-medium">{ctrl.hostname}</div>
									<div class="text-xs text-muted-foreground">Latency: {ctrl.latency_ms} ms</div>
								</div>
							</div>
							<Badge variant={ctrl.mode === 'primary' ? 'default' : 'secondary'}>
								{ctrl.mode}
							</Badge>
						</div>
					{/each}
				</div>
			</Card.CardContent>
		</Card.Card>

		<Card.Card>
			<Card.CardHeader>
				<Card.CardTitle class="flex items-center gap-2">
					<Cpu class="h-4 w-4" />
					Scheduler Statistics
				</Card.CardTitle>
			</Card.CardHeader>
			<Card.CardContent>
				<div class="grid grid-cols-2 gap-y-2 text-sm">
					<span class="text-muted-foreground">Jobs Submitted</span>
					<span class="text-right font-medium">{diag.jobs_submitted.toLocaleString()}</span>
					<span class="text-muted-foreground">Jobs Started</span>
					<span class="text-right font-medium">{diag.jobs_started.toLocaleString()}</span>
					<span class="text-muted-foreground">Jobs Completed</span>
					<span class="text-right font-medium">{diag.jobs_completed.toLocaleString()}</span>
					<span class="text-muted-foreground">Jobs Cancelled</span>
					<span class="text-right font-medium">{diag.jobs_cancelled.toLocaleString()}</span>
					<span class="text-muted-foreground">Jobs Failed</span>
					<span class="text-right font-medium">{diag.jobs_failed.toLocaleString()}</span>

					<Separator class="col-span-2 my-1" />

					<span class="text-muted-foreground">Schedule Cycles</span>
					<span class="text-right font-medium">{diag.schedule_cycle_count.toLocaleString()}</span>
					<span class="text-muted-foreground">Backfill Cycles</span>
					<span class="text-right font-medium">{diag.backfill_cycle_count.toLocaleString()}</span>
					<span class="text-muted-foreground">Backfill Depth (tried)</span>
					<span class="text-right font-medium">{diag.backfill_last_depth_try}</span>

					<Separator class="col-span-2 my-1" />

					<span class="text-muted-foreground">Server Threads</span>
					<span class="text-right font-medium">{diag.server_thread_count}</span>
					<span class="text-muted-foreground">Agent Threads</span>
					<span class="text-right font-medium">{diag.agent_thread_count}</span>
					<span class="text-muted-foreground">Agent Queue</span>
					<span class="text-right font-medium">{diag.agent_queue_size}</span>
					<span class="text-muted-foreground">DBD Agent Queue</span>
					<span class="text-right font-medium">{diag.dbd_agent_queue_size}</span>
				</div>
			</Card.CardContent>
		</Card.Card>
	</div>

	<Card.Card>
		<Card.CardHeader>
			<Card.CardTitle>RPC Statistics by Type</Card.CardTitle>
		</Card.CardHeader>
		<Card.CardContent class="p-0">
			<Table.Table>
				<Table.TableHeader>
					<Table.TableRow>
						<Table.TableHead>RPC Type</Table.TableHead>
						<Table.TableHead class="text-right">Count</Table.TableHead>
						<Table.TableHead class="text-right">Avg Time (&micro;s)</Table.TableHead>
						<Table.TableHead class="text-right">Total Time (ms)</Table.TableHead>
					</Table.TableRow>
				</Table.TableHeader>
				<Table.TableBody>
					{#each rpcStats.sort((a, b) => b.count - a.count) as rpc}
						<Table.TableRow>
							<Table.TableCell class="font-mono text-xs">{rpc.type}</Table.TableCell>
							<Table.TableCell class="text-right">{rpc.count.toLocaleString()}</Table.TableCell>
							<Table.TableCell class="text-right">{rpc.avg_time_us.toLocaleString()}</Table.TableCell>
							<Table.TableCell class="text-right">{Math.round(rpc.total_time_us / 1000).toLocaleString()}</Table.TableCell>
						</Table.TableRow>
					{/each}
				</Table.TableBody>
			</Table.Table>
		</Card.CardContent>
	</Card.Card>

	<Card.Card>
		<Card.CardHeader>
			<Card.CardTitle>RPC Statistics by User</Card.CardTitle>
		</Card.CardHeader>
		<Card.CardContent class="p-0">
			<Table.Table>
				<Table.TableHeader>
					<Table.TableRow>
						<Table.TableHead>User</Table.TableHead>
						<Table.TableHead class="text-right">Count</Table.TableHead>
						<Table.TableHead class="text-right">Avg Time (&micro;s)</Table.TableHead>
						<Table.TableHead class="text-right">Total Time (ms)</Table.TableHead>
					</Table.TableRow>
				</Table.TableHeader>
				<Table.TableBody>
					{#each rpcUserStats.sort((a, b) => b.count - a.count) as rpc}
						<Table.TableRow>
							<Table.TableCell>
								<Badge variant="secondary" class="text-xs">{rpc.user}</Badge>
							</Table.TableCell>
							<Table.TableCell class="text-right">{rpc.count.toLocaleString()}</Table.TableCell>
							<Table.TableCell class="text-right">{rpc.avg_time_us.toLocaleString()}</Table.TableCell>
							<Table.TableCell class="text-right">{Math.round(rpc.total_time_us / 1000).toLocaleString()}</Table.TableCell>
						</Table.TableRow>
					{/each}
				</Table.TableBody>
			</Table.Table>
		</Card.CardContent>
	</Card.Card>
</div>
