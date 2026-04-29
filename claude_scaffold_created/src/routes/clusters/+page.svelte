<script lang="ts">
	import { nodes, jobs, partitions, reservations } from '$lib/mock-data';
	import { formatMemory } from '$lib/helpers';
	import * as Card from '$lib/components/ui/card/index.js';
	import * as Table from '$lib/components/ui/table/index.js';
	import { Badge } from '$lib/components/ui/badge/index.js';
	import { Separator } from '$lib/components/ui/separator/index.js';
	import {
		Network,
		Server,
		Cpu,
		MemoryStick,
		ListTodo,
		Layers,
		CalendarClock,
		HardDrive
	} from '@lucide/svelte';

	const cluster = {
		name: 'hpc01',
		version: '23.11.4',
		nodes: {
			total: nodes.length,
			allocated: nodes.filter((n) => n.state[0] === 'ALLOCATED').length,
			idle: nodes.filter((n) => n.state[0] === 'IDLE').length,
			mixed: nodes.filter((n) => n.state[0] === 'MIXED').length,
			draining: nodes.filter((n) => ['DRAINING', 'DRAINED'].includes(n.state[0])).length,
			down: nodes.filter((n) => n.state[0] === 'DOWN').length
		},
		cpus: {
			total: nodes.reduce((s, n) => s + n.cpus, 0),
			allocated: nodes.reduce((s, n) => s + n.alloc_cpus, 0)
		},
		memory: {
			total: nodes.reduce((s, n) => s + n.real_memory, 0),
			allocated: nodes.reduce((s, n) => s + n.alloc_memory, 0)
		},
		jobs: {
			total: jobs.length,
			running: jobs.filter((j) => j.job_state[0] === 'RUNNING').length,
			pending: jobs.filter((j) => j.job_state[0] === 'PENDING').length,
			completed: jobs.filter((j) => j.job_state[0] === 'COMPLETED').length,
			failed: jobs.filter((j) => j.job_state[0] === 'FAILED').length,
			cancelled: jobs.filter((j) => j.job_state[0] === 'CANCELLED').length
		},
		partitions: partitions.length,
		reservations: reservations.length
	};

	const cpuPct = Math.round((cluster.cpus.allocated / cluster.cpus.total) * 100);
	const memPct = Math.round((cluster.memory.allocated / cluster.memory.total) * 100);

	const gpuNodes = nodes.filter((n) => n.gres && n.gres.length > 0);
	const architectures = [...new Set(nodes.map((n) => n.architecture))];
	const osList = [...new Set(nodes.map((n) => n.operating_system))];
	const allFeatures = [...new Set(nodes.flatMap((n) => n.features ?? []))];

	const accounts = [...new Set(jobs.map((j) => j.account))];
	const users = [...new Set(jobs.map((j) => j.user_name))];
</script>

<div class="space-y-6">
	<div>
		<h1 class="text-2xl font-bold">Clusters</h1>
		<p class="text-sm text-muted-foreground">Cluster overview and resource summary</p>
	</div>

	<Card.Card>
		<Card.CardHeader class="flex flex-row items-center gap-3">
			<div class="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
				<Network class="h-5 w-5 text-primary" />
			</div>
			<div>
				<Card.CardTitle class="text-xl">{cluster.name}</Card.CardTitle>
				<Card.CardDescription>Slurm {cluster.version}</Card.CardDescription>
			</div>
			<Badge variant="default" class="ml-auto">Active</Badge>
		</Card.CardHeader>
	</Card.Card>

	<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
		<Card.Card>
			<Card.CardHeader class="flex flex-row items-center justify-between pb-2">
				<Card.CardTitle class="text-sm font-medium">Nodes</Card.CardTitle>
				<Server class="h-4 w-4 text-muted-foreground" />
			</Card.CardHeader>
			<Card.CardContent>
				<div class="text-2xl font-bold">{cluster.nodes.total}</div>
				<div class="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-muted-foreground">
					<span>{cluster.nodes.allocated} allocated</span>
					<span>{cluster.nodes.idle} idle</span>
					<span>{cluster.nodes.mixed} mixed</span>
					<span>{cluster.nodes.draining} draining</span>
					<span>{cluster.nodes.down} down</span>
				</div>
			</Card.CardContent>
		</Card.Card>

		<Card.Card>
			<Card.CardHeader class="flex flex-row items-center justify-between pb-2">
				<Card.CardTitle class="text-sm font-medium">CPUs</Card.CardTitle>
				<Cpu class="h-4 w-4 text-muted-foreground" />
			</Card.CardHeader>
			<Card.CardContent>
				<div class="text-2xl font-bold">{cluster.cpus.total}</div>
				<p class="text-xs text-muted-foreground">{cluster.cpus.allocated} allocated ({cpuPct}%)</p>
				<div class="mt-2 h-2 w-full overflow-hidden rounded-full bg-secondary">
					<div class="h-full rounded-full bg-primary" style="width: {cpuPct}%"></div>
				</div>
			</Card.CardContent>
		</Card.Card>

		<Card.Card>
			<Card.CardHeader class="flex flex-row items-center justify-between pb-2">
				<Card.CardTitle class="text-sm font-medium">Memory</Card.CardTitle>
				<MemoryStick class="h-4 w-4 text-muted-foreground" />
			</Card.CardHeader>
			<Card.CardContent>
				<div class="text-2xl font-bold">{formatMemory(cluster.memory.total)}</div>
				<p class="text-xs text-muted-foreground">
					{formatMemory(cluster.memory.allocated)} allocated ({memPct}%)
				</p>
				<div class="mt-2 h-2 w-full overflow-hidden rounded-full bg-secondary">
					<div class="h-full rounded-full bg-primary" style="width: {memPct}%"></div>
				</div>
			</Card.CardContent>
		</Card.Card>

		<Card.Card>
			<Card.CardHeader class="flex flex-row items-center justify-between pb-2">
				<Card.CardTitle class="text-sm font-medium">Jobs</Card.CardTitle>
				<ListTodo class="h-4 w-4 text-muted-foreground" />
			</Card.CardHeader>
			<Card.CardContent>
				<div class="text-2xl font-bold">{cluster.jobs.total}</div>
				<div class="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-muted-foreground">
					<span>{cluster.jobs.running} running</span>
					<span>{cluster.jobs.pending} pending</span>
					<span>{cluster.jobs.completed} completed</span>
					<span>{cluster.jobs.failed} failed</span>
				</div>
			</Card.CardContent>
		</Card.Card>
	</div>

	<div class="grid gap-4 lg:grid-cols-2">
		<Card.Card>
			<Card.CardHeader>
				<Card.CardTitle class="flex items-center gap-2">
					<HardDrive class="h-4 w-4" />
					Cluster Details
				</Card.CardTitle>
			</Card.CardHeader>
			<Card.CardContent>
				<div class="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-sm">
					<span class="text-muted-foreground">Architecture</span>
					<span>{architectures.join(', ')}</span>

					<span class="text-muted-foreground">Operating System</span>
					<span>{osList.join(', ')}</span>

					<span class="text-muted-foreground">GPU Nodes</span>
					<span>
						{#if gpuNodes.length > 0}
							{gpuNodes.length} ({gpuNodes.map((n) => n.name).join(', ')})
						{:else}
							None
						{/if}
					</span>

					<span class="text-muted-foreground">Features</span>
					<div class="flex flex-wrap gap-1">
						{#each allFeatures as feature}
							<Badge variant="secondary" class="text-xs">{feature}</Badge>
						{/each}
					</div>

					<span class="text-muted-foreground">Partitions</span>
					<span>{cluster.partitions}</span>

					<span class="text-muted-foreground">Reservations</span>
					<span>{cluster.reservations}</span>
				</div>
			</Card.CardContent>
		</Card.Card>

		<Card.Card>
			<Card.CardHeader>
				<Card.CardTitle class="flex items-center gap-2">
					<Layers class="h-4 w-4" />
					Partitions
				</Card.CardTitle>
			</Card.CardHeader>
			<Card.CardContent class="p-0">
				<Table.Table>
					<Table.TableHeader>
						<Table.TableRow>
							<Table.TableHead>Name</Table.TableHead>
							<Table.TableHead>State</Table.TableHead>
							<Table.TableHead class="text-right">Nodes</Table.TableHead>
							<Table.TableHead class="text-right">CPUs</Table.TableHead>
						</Table.TableRow>
					</Table.TableHeader>
					<Table.TableBody>
						{#each partitions as p}
							<Table.TableRow>
								<Table.TableCell class="font-medium">{p.name}</Table.TableCell>
								<Table.TableCell>
									<Badge variant={p.partition.state[0] === 'UP' ? 'default' : 'destructive'}>
										{p.partition.state[0]}
									</Badge>
								</Table.TableCell>
								<Table.TableCell class="text-right">{p.nodes.total}</Table.TableCell>
								<Table.TableCell class="text-right">{p.cpus.total}</Table.TableCell>
							</Table.TableRow>
						{/each}
					</Table.TableBody>
				</Table.Table>
			</Card.CardContent>
		</Card.Card>
	</div>

	<Card.Card>
		<Card.CardHeader>
			<Card.CardTitle class="flex items-center gap-2">
				<CalendarClock class="h-4 w-4" />
				Active Accounts &amp; Users
			</Card.CardTitle>
		</Card.CardHeader>
		<Card.CardContent>
			<div class="space-y-4">
				<div>
					<p class="mb-2 text-sm text-muted-foreground">Accounts ({accounts.length})</p>
					<div class="flex flex-wrap gap-1">
						{#each accounts as account}
							<Badge variant="outline">{account}</Badge>
						{/each}
					</div>
				</div>
				<Separator />
				<div>
					<p class="mb-2 text-sm text-muted-foreground">Users ({users.length})</p>
					<div class="flex flex-wrap gap-1">
						{#each users as user}
							<Badge variant="secondary">{user}</Badge>
						{/each}
					</div>
				</div>
			</div>
		</Card.CardContent>
	</Card.Card>
</div>
