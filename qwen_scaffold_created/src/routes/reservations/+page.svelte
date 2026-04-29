<script lang="ts">
	import {
		Card,
		CardContent,
		CardHeader,
		CardTitle
	} from '$lib/components/ui/card';
	import { Badge } from '$lib/components/ui/badge';
	import { reservations } from '$lib/mock-data/reservations';
	import { CalendarDays } from '@lucide/svelte';
	import ThemeToggle from '$lib/components/ThemeToggle.svelte';

	function formatDate(ts: number): string {
		if (ts === 0) return '-';
		return new Date(ts * 1000).toLocaleString();
	}

	function reservationFlags(flags: string[]): Array<{ label: string; variant: 'default' | 'secondary' | 'outline' | 'destructive' }> {
		return flags.map((f) => {
			if (f === 'MAINT') return { label: f, variant: 'destructive' as const };
			if (f === 'WEEKLY' || f === 'DAILY') return { label: f, variant: 'secondary' as const };
			return { label: f, variant: 'outline' as const };
		});
	}

	const totalReservations = reservations.length;
	const activeReservations = reservations.filter((r) => {
		const now = Math.floor(Date.now() / 1000);
		return r.start_time.set && r.start_time.number <= now && (!r.end_time.set || r.end_time.number >= now);
	}).length;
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
			<a href="/jobs" class="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground">Jobs</a>
			<a href="/partitions" class="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground">Partitions</a>
			<a href="/reservations" class="rounded-md px-3 py-2 text-sm font-medium text-foreground bg-accent">Reservations</a>
			<a href="/accounts" class="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground">Accounts & Users</a>
		</nav>
	</aside>

	<!-- Main Content -->
	<main class="flex-1 p-8">
		<div class="mx-auto max-w-7xl">
			<div class="mb-6">
				<div class="flex items-center gap-2">
					<CalendarDays class="h-6 w-6" />
					<h1 class="text-3xl font-bold tracking-tight">Reservations</h1>
				</div>
				<p class="mt-2 text-muted-foreground">Resource reservations on the cluster</p>
			</div>

			<!-- Summary Cards -->
			<div class="grid gap-4 md:grid-cols-2 mb-6">
				<Card>
					<CardHeader class="pb-2"><CardTitle class="text-sm font-medium">Total</CardTitle></CardHeader>
					<CardContent><div class="text-2xl font-bold">{totalReservations}</div></CardContent>
				</Card>
				<Card>
					<CardHeader class="pb-2"><CardTitle class="text-sm font-medium">Active</CardTitle></CardHeader>
					<CardContent><div class="text-2xl font-bold text-green-600">{activeReservations}</div></CardContent>
				</Card>
			</div>

			<!-- Reservations Table -->
			<div class="rounded-md border">
				<table class="w-full text-sm">
					<thead class="bg-muted">
						<tr>
							<th class="px-4 py-2 text-left font-medium">Name</th>
							<th class="px-4 py-2 text-left font-medium">Accounts</th>
							<th class="px-4 py-2 text-left font-medium">Users</th>
							<th class="px-4 py-2 text-left font-medium">Partition</th>
							<th class="px-4 py-2 text-left font-medium">Nodes</th>
							<th class="px-4 py-2 text-left font-medium">Core Count</th>
							<th class="px-4 py-2 text-left font-medium">Start Time</th>
							<th class="px-4 py-2 text-left font-medium">End Time</th>
							<th class="px-4 py-2 text-left font-medium">Flags</th>
						</tr>
					</thead>
					<tbody>
						{#each reservations as r}
							<tr class="border-t hover:bg-muted/50">
								<td class="px-4 py-2 font-mono font-medium">{r.name}</td>
								<td class="px-4 py-2">{r.accounts || '-'}</td>
								<td class="px-4 py-2">{r.users || '-'}</td>
								<td class="px-4 py-2">{r.partition}</td>
								<td class="px-4 py-2 font-mono">{r.node_list}</td>
								<td class="px-4 py-2">{r.core_count || '-'}</td>
								<td class="px-4 py-2 text-muted-foreground">{formatDate(r.start_time.number)}</td>
								<td class="px-4 py-2 text-muted-foreground">{formatDate(r.end_time.number)}</td>
								<td class="px-4 py-2">
									<div class="flex flex-wrap gap-1">
										{#each reservationFlags(r.flags) as flag}
											<Badge variant={flag.variant} class="text-xs">{flag.label}</Badge>
										{/each}
									</div>
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>
	</main>
</div>
