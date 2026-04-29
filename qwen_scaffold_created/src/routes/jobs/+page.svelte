<script lang="ts">
	import {
		Card,
		CardContent,
		CardHeader,
		CardTitle
	} from '$lib/components/ui/card';
	import { Badge } from '$lib/components/ui/badge';
	import { Input } from '$lib/components/ui/input';
	import { Tabs, TabsContent, TabsList, TabsTrigger } from '$lib/components/ui/tabs';
	import { jobs } from '$lib/mock-data/jobs';
	import { Cpu } from '@lucide/svelte';
	import ThemeToggle from '$lib/components/ThemeToggle.svelte';

	let searchQuery = $state('');

	function formatDate(ts: number): string {
		if (ts === 0) return '-';
		return new Date(ts * 1000).toLocaleString();
	}

	function formatDuration(submit: number, end: number): string {
		if (end === 0) {
			const diff = Math.floor(Date.now() / 1000) - submit;
			const hours = Math.floor(diff / 3600);
			const mins = Math.floor((diff % 3600) / 60);
			return `${hours}h ${mins}m`;
		}
		const diff = end - submit;
		const hours = Math.floor(diff / 3600);
		const mins = Math.floor((diff % 3600) / 60);
		return `${hours}h ${mins}m`;
	}

	function jobStateBadge(state: string[]) {
		if (state.includes('RUNNING')) return { label: 'Running', variant: 'default' as const };
		if (state.includes('PENDING')) return { label: 'Pending', variant: 'secondary' as const };
		if (state.includes('COMPLETED')) return { label: 'Completed', variant: 'outline' as const };
		if (state.includes('FAILED')) return { label: 'Failed', variant: 'destructive' as const };
		if (state.includes('CANCELLED')) return { label: 'Cancelled', variant: 'destructive' as const };
		if (state.includes('TIMEOUT')) return { label: 'Timeout', variant: 'destructive' as const };
		if (state.includes('SUSPENDED')) return { label: 'Suspended', variant: 'outline' as const };
		return { label: state.join(', '), variant: 'outline' as const };
	}

	function filteredJobs() {
		if (!searchQuery) return jobs;
		const q = searchQuery.toLowerCase();
		return jobs.filter(
			(j) =>
				j.name.toLowerCase().includes(q) ||
				j.user_name.toLowerCase().includes(q) ||
				j.account.toLowerCase().includes(q) ||
				j.partition.toLowerCase().includes(q) ||
				j.job_state.some((s) => s.toLowerCase().includes(q)) ||
				String(j.job_id).includes(q)
		);
	}

	const totalJobs = jobs.length;
	const runningJobs = jobs.filter((j) => j.job_state.includes('RUNNING')).length;
	const pendingJobs = jobs.filter((j) => j.job_state.includes('PENDING')).length;
	const completedJobs = jobs.filter((j) => j.job_state.includes('COMPLETED')).length;
	const failedJobs = jobs.filter((j) => j.job_state.includes('FAILED')).length;
</script>

<div class="flex min-h-screen">
	<!-- Sidebar -->
	<aside class="w-64 border-r bg-card p-6">
		<div class="flex items-center justify-between mb-4">
			<span class="text-sm font-semibold">Navigation</span>
			<ThemeToggle />
		</div>
		<nav class="flex flex-col gap-2">
			<a href="/" class="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground">Overview</a>
			<a href="/nodes" class="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground">Nodes</a>
			<a href="/jobs" class="rounded-md px-3 py-2 text-sm font-medium text-foreground bg-accent">Jobs</a>
			<a href="/partitions" class="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground">Partitions</a>
			<a href="/reservations" class="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground">Reservations</a>
			<a href="/accounts" class="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground">Accounts & Users</a>
		</nav>
	</aside>

	<!-- Main Content -->
	<main class="flex-1 p-8">
		<div class="mx-auto max-w-7xl">
			<div class="mb-6">
				<div class="flex items-center gap-2">
					<Cpu class="h-6 w-6" />
					<h1 class="text-3xl font-bold tracking-tight">Jobs</h1>
				</div>
				<p class="mt-2 text-muted-foreground">Job queue and history</p>
			</div>

			<!-- Summary Cards -->
			<div class="grid gap-4 md:grid-cols-4 mb-6">
				<Card>
					<CardHeader class="pb-2"><CardTitle class="text-sm font-medium">Total</CardTitle></CardHeader>
					<CardContent><div class="text-2xl font-bold">{totalJobs}</div></CardContent>
				</Card>
				<Card>
					<CardHeader class="pb-2"><CardTitle class="text-sm font-medium">Running</CardTitle></CardHeader>
					<CardContent><div class="text-2xl font-bold text-green-600">{runningJobs}</div></CardContent>
				</Card>
				<Card>
					<CardHeader class="pb-2"><CardTitle class="text-sm font-medium">Pending</CardTitle></CardHeader>
					<CardContent><div class="text-2xl font-bold text-yellow-600">{pendingJobs}</div></CardContent>
				</Card>
				<Card>
					<CardHeader class="pb-2"><CardTitle class="text-sm font-medium">Failed</CardTitle></CardHeader>
					<CardContent><div class="text-2xl font-bold text-red-600">{failedJobs}</div></CardContent>
				</Card>
			</div>

			<Tabs value="all">
				<div class="flex items-center justify-between mb-4">
					<TabsList>
						<TabsTrigger value="all">All Jobs</TabsTrigger>
						<TabsTrigger value="active">Active</TabsTrigger>
						<TabsTrigger value="completed">Completed</TabsTrigger>
					</TabsList>
					<Input
						type="text"
						placeholder="Search jobs..."
						bind:value={searchQuery}
						class="max-w-xs"
					/>
				</div>

				<TabsContent value="all">
					<div class="rounded-md border">
						<table class="w-full text-sm">
							<thead class="bg-muted">
								<tr>
									<th class="px-4 py-2 text-left font-medium">Job ID</th>
									<th class="px-4 py-2 text-left font-medium">Name</th>
									<th class="px-4 py-2 text-left font-medium">State</th>
									<th class="px-4 py-2 text-left font-medium">User</th>
									<th class="px-4 py-2 text-left font-medium">Account</th>
									<th class="px-4 py-2 text-left font-medium">Partition</th>
									<th class="px-4 py-2 text-left font-medium">CPUs</th>
									<th class="px-4 py-2 text-left font-medium">Nodes</th>
									<th class="px-4 py-2 text-left font-medium">Submit Time</th>
									<th class="px-4 py-2 text-left font-medium">Duration</th>
								</tr>
							</thead>
							<tbody>
								{#each filteredJobs() as job}
									{@const badge = jobStateBadge(job.job_state)}
									<tr class="border-t hover:bg-muted/50">
										<td class="px-4 py-2 font-mono font-medium">{job.job_id}</td>
										<td class="px-4 py-2">{job.name}</td>
										<td class="px-4 py-2"><Badge variant={badge.variant}>{badge.label}</Badge></td>
										<td class="px-4 py-2">{job.user_name}</td>
										<td class="px-4 py-2">{job.account}</td>
										<td class="px-4 py-2">{job.partition}</td>
										<td class="px-4 py-2">{job.cpus.number}</td>
										<td class="px-4 py-2">{job.nodes || '-'}</td>
										<td class="px-4 py-2 text-muted-foreground">{formatDate(job.submit_time.number)}</td>
										<td class="px-4 py-2 text-muted-foreground">
											{formatDuration(job.submit_time.number, job.end_time?.number ?? 0)}
										</td>
									</tr>
								{/each}
							</tbody>
						</table>
					</div>
				</TabsContent>

				<TabsContent value="active">
					<div class="rounded-md border">
						<table class="w-full text-sm">
							<thead class="bg-muted">
								<tr>
									<th class="px-4 py-2 text-left font-medium">Job ID</th>
									<th class="px-4 py-2 text-left font-medium">Name</th>
									<th class="px-4 py-2 text-left font-medium">State</th>
									<th class="px-4 py-2 text-left font-medium">User</th>
									<th class="px-4 py-2 text-left font-medium">CPUs</th>
									<th class="px-4 py-2 text-left font-medium">Nodes</th>
									<th class="px-4 py-2 text-left font-medium">Submit Time</th>
								</tr>
							</thead>
							<tbody>
								{#each filteredJobs().filter((j) => j.job_state.includes('RUNNING') || j.job_state.includes('PENDING')) as job}
									{@const badge = jobStateBadge(job.job_state)}
									<tr class="border-t hover:bg-muted/50">
										<td class="px-4 py-2 font-mono font-medium">{job.job_id}</td>
										<td class="px-4 py-2">{job.name}</td>
										<td class="px-4 py-2"><Badge variant={badge.variant}>{badge.label}</Badge></td>
										<td class="px-4 py-2">{job.user_name}</td>
										<td class="px-4 py-2">{job.cpus.number}</td>
										<td class="px-4 py-2">{job.nodes || '-'}</td>
										<td class="px-4 py-2 text-muted-foreground">{formatDate(job.submit_time.number)}</td>
									</tr>
								{/each}
							</tbody>
						</table>
					</div>
				</TabsContent>

				<TabsContent value="completed">
					<div class="rounded-md border">
						<table class="w-full text-sm">
							<thead class="bg-muted">
								<tr>
									<th class="px-4 py-2 text-left font-medium">Job ID</th>
									<th class="px-4 py-2 text-left font-medium">Name</th>
									<th class="px-4 py-2 text-left font-medium">State</th>
									<th class="px-4 py-2 text-left font-medium">User</th>
									<th class="px-4 py-2 text-left font-medium">Exit Code</th>
									<th class="px-4 py-2 text-left font-medium">Duration</th>
								</tr>
							</thead>
							<tbody>
								{#each filteredJobs().filter((j) => j.job_state.includes('COMPLETED') || j.job_state.includes('FAILED') || j.job_state.includes('CANCELLED')) as job}
									{@const badge = jobStateBadge(job.job_state)}
									<tr class="border-t hover:bg-muted/50">
										<td class="px-4 py-2 font-mono font-medium">{job.job_id}</td>
										<td class="px-4 py-2">{job.name}</td>
										<td class="px-4 py-2"><Badge variant={badge.variant}>{badge.label}</Badge></td>
										<td class="px-4 py-2">{job.user_name}</td>
										<td class="px-4 py-2">
											{#if job.exit_code}
												{job.exit_code.return_code.number}
											{:else}
												-
											{/if}
										</td>
										<td class="px-4 py-2 text-muted-foreground">
											{formatDuration(job.submit_time.number, job.end_time?.number ?? 0)}
										</td>
									</tr>
								{/each}
							</tbody>
						</table>
					</div>
				</TabsContent>
			</Tabs>
		</div>
	</main>
</div>
