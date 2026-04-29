<script lang="ts">
	import {
		Card,
		CardContent,
		CardDescription,
		CardHeader,
		CardTitle
	} from '$lib/components/ui/card';
	import { Badge } from '$lib/components/ui/badge';
	import { Server, Cpu, Layers, CalendarDays, Users, Briefcase } from '@lucide/svelte';
	import { nodes } from '$lib/mock-data/nodes';
	import { jobs } from '$lib/mock-data/jobs';
	import { partitions } from '$lib/mock-data/partitions';
	import { reservations } from '$lib/mock-data/reservations';
	import { accounts } from '$lib/mock-data/accounts';
	import { users } from '$lib/mock-data/users';
	import ThemeToggle from '$lib/components/ThemeToggle.svelte';

	const totalNodes = nodes.length;
	const allocatedNodes = nodes.filter((n) => n.state.includes('ALLOCATED') || n.state.includes('MIXED')).length;
	const idleNodes = nodes.filter((n) => n.state.includes('IDLE')).length;
	const downNodes = nodes.filter((n) => n.state.includes('DOWN') || n.state.includes('DRAINED')).length;

	const totalJobs = jobs.length;
	const runningJobs = jobs.filter((j) => j.job_state.includes('RUNNING')).length;
	const pendingJobs = jobs.filter((j) => j.job_state.includes('PENDING')).length;
	const completedJobs = jobs.filter((j) => j.job_state.includes('COMPLETED')).length;
	const failedJobs = jobs.filter((j) => j.job_state.includes('FAILED')).length;

	const totalPartitions = partitions.length;
	const upPartitions = partitions.filter((p) => p.partition.state.includes('UP')).length;

	const totalReservations = reservations.length;
	const totalAccounts = accounts.length;
	const totalUsers = users.length;

	function formatDate(ts: number): string {
		return new Date(ts * 1000).toLocaleString();
	}

	const stats = [
		{
			title: 'Nodes',
			total: totalNodes,
			details: [
				{ label: 'Allocated', count: allocatedNodes, variant: 'default' as const },
				{ label: 'Idle', count: idleNodes, variant: 'secondary' as const },
				{ label: 'Down/Drained', count: downNodes, variant: 'destructive' as const }
			],
			icon: Server
		},
		{
			title: 'Jobs',
			total: totalJobs,
			details: [
				{ label: 'Running', count: runningJobs, variant: 'default' as const },
				{ label: 'Pending', count: pendingJobs, variant: 'secondary' as const },
				{ label: 'Completed', count: completedJobs, variant: 'outline' as const },
				{ label: 'Failed', count: failedJobs, variant: 'destructive' as const }
			],
			icon: Cpu
		},
		{
			title: 'Partitions',
			total: totalPartitions,
			details: [{ label: 'Up', count: upPartitions, variant: 'default' as const }],
			icon: Layers
		},
		{
			title: 'Reservations',
			total: totalReservations,
			details: [],
			icon: CalendarDays
		},
		{
			title: 'Accounts',
			total: totalAccounts,
			details: [],
			icon: Briefcase
		},
		{
			title: 'Users',
			total: totalUsers,
			details: [],
			icon: Users
		}
	];
</script>

<div class="flex min-h-screen">
	<!-- Sidebar -->
	<aside class="w-64 border-r bg-card p-6">
		<div class="flex items-center justify-between mb-4">
			<span class="text-sm font-semibold">Navigation</span>
			<ThemeToggle />
		</div>
		<nav class="flex flex-col gap-2">
			<a
				href="/"
				class="rounded-md px-3 py-2 text-sm font-medium text-foreground bg-accent"
			>
				Overview
			</a>
			<a
				href="/nodes"
				class="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
			>
				Nodes
			</a>
			<a
				href="/jobs"
				class="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
			>
				Jobs
			</a>
			<a
				href="/partitions"
				class="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
			>
				Partitions
			</a>
			<a
				href="/reservations"
				class="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
			>
				Reservations
			</a>
			<a
				href="/accounts"
				class="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
			>
				Accounts & Users
			</a>
		</nav>
	</aside>

	<!-- Main Content -->
	<main class="flex-1 p-8">
		<div class="mx-auto max-w-7xl">
			<div class="mb-8">
				<h1 class="text-3xl font-bold tracking-tight">Slurm Cluster Overview</h1>
				<p class="mt-2 text-muted-foreground">
					Monitor your HPC cluster status, jobs, and resources
				</p>
			</div>

			<!-- Stats Grid -->
			<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
				{#each stats as stat}
					<Card>
						<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
							<CardTitle class="text-sm font-medium">{stat.title}</CardTitle>
							<stat.icon class="h-4 w-4 text-muted-foreground" />
						</CardHeader>
						<CardContent>
							<div class="text-2xl font-bold">{stat.total}</div>
							<div class="mt-2 flex flex-wrap gap-1">
								{#each stat.details as detail}
									<Badge variant={detail.variant} class="text-xs">
										{detail.count} {detail.label}
									</Badge>
								{/each}
							</div>
						</CardContent>
					</Card>
				{/each}
			</div>

			<!-- Running Jobs Summary -->
			<div class="mt-8">
				<h2 class="text-xl font-semibold mb-4">Running Jobs</h2>
				<div class="rounded-md border">
					<table class="w-full text-sm">
						<thead class="bg-muted">
							<tr>
								<th class="px-4 py-2 text-left font-medium">Job ID</th>
								<th class="px-4 py-2 text-left font-medium">Name</th>
								<th class="px-4 py-2 text-left font-medium">User</th>
								<th class="px-4 py-2 text-left font-medium">Account</th>
								<th class="px-4 py-2 text-left font-medium">Partition</th>
								<th class="px-4 py-2 text-left font-medium">CPUs</th>
								<th class="px-4 py-2 text-left font-medium">Nodes</th>
								<th class="px-4 py-2 text-left font-medium">Submitted</th>
							</tr>
						</thead>
						<tbody>
							{#each jobs.filter((j) => j.job_state.includes('RUNNING')) as job}
								<tr class="border-t">
									<td class="px-4 py-2 font-mono">{job.job_id}</td>
									<td class="px-4 py-2">{job.name}</td>
									<td class="px-4 py-2">{job.user_name}</td>
									<td class="px-4 py-2">{job.account}</td>
									<td class="px-4 py-2">{job.partition}</td>
									<td class="px-4 py-2">{job.cpus.number}</td>
									<td class="px-4 py-2">{job.nodes || '-'}</td>
									<td class="px-4 py-2 text-muted-foreground">
										{formatDate(job.submit_time.number)}
									</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			</div>

			<!-- Node Status Summary -->
			<div class="mt-8">
				<h2 class="text-xl font-semibold mb-4">Node Status</h2>
				<div class="rounded-md border">
					<table class="w-full text-sm">
						<thead class="bg-muted">
							<tr>
								<th class="px-4 py-2 text-left font-medium">Name</th>
								<th class="px-4 py-2 text-left font-medium">State</th>
								<th class="px-4 py-2 text-left font-medium">CPUs</th>
								<th class="px-4 py-2 text-left font-medium">Alloc CPUs</th>
								<th class="px-4 py-2 text-left font-medium">Memory (MB)</th>
								<th class="px-4 py-2 text-left font-medium">Alloc Memory</th>
								<th class="px-4 py-2 text-left font-medium">GRES</th>
								<th class="px-4 py-2 text-left font-medium">Partitions</th>
							</tr>
						</thead>
						<tbody>
							{#each nodes as node}
								<tr class="border-t">
									<td class="px-4 py-2 font-mono">{node.name}</td>
									<td class="px-4 py-2">
										{#if node.state.includes('ALLOCATED')}
											<Badge variant="default">Allocated</Badge>
										{:else if node.state.includes('MIXED')}
											<Badge>Mixed</Badge>
										{:else if node.state.includes('IDLE')}
											<Badge variant="secondary">Idle</Badge>
										{:else if node.state.includes('DRAINED') || node.state.includes('DOWN')}
											<Badge variant="destructive">
												{node.state.join(', ')}
											</Badge>
										{:else}
											<Badge variant="outline">{node.state.join(', ')}</Badge>
										{/if}
									</td>
									<td class="px-4 py-2">{node.cpus}</td>
									<td class="px-4 py-2">{node.alloc_cpus}</td>
									<td class="px-4 py-2">{node.real_memory.toLocaleString()}</td>
									<td class="px-4 py-2">{node.alloc_memory.toLocaleString()}</td>
									<td class="px-4 py-2 text-muted-foreground">{node.gres || '-'}</td>
									<td class="px-4 py-2 text-muted-foreground">{node.partitions.join(', ')}</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	</main>
</div>
