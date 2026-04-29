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
	import { mockReservations } from '$lib/mock-data';

	function formatTime(epoch: number): string {
		if (!epoch || epoch === 0) return '-';
		return new Date(epoch * 1000).toLocaleString();
	}

	function getDuration(start: number, end: number): string {
		if (!start || !end || start === 0 || end === 0) return '-';
		const duration = end - start;
		const hours = Math.floor(duration / 3600);
		const minutes = Math.floor((duration % 3600) / 60);
		if (hours >= 24) {
			const days = Math.floor(hours / 24);
			return `${days}d ${hours % 24}h`;
		}
		return `${hours}h ${minutes}m`;
	}

	function isActive(start: number, end: number): boolean {
		const now = Math.floor(Date.now() / 1000);
		return now >= start && now <= end;
	}
</script>

<div class="space-y-6">
	<div class="flex items-center justify-between">
		<div>
			<h2 class="text-2xl font-bold tracking-tight">Reservations</h2>
			<p class="text-muted-foreground">View and manage resource reservations</p>
		</div>
		<Badge variant="outline">{mockReservations.length} total</Badge>
	</div>

	<Card>
		<CardHeader>
			<CardTitle>All Reservations</CardTitle>
		</CardHeader>
		<CardContent>
			<Table>
				<TableHeader>
					<TableRow>
						<TableHead>Name</TableHead>
						<TableHead>Status</TableHead>
						<TableHead>Flags</TableHead>
						<TableHead>Nodes</TableHead>
						<TableHead>Cores</TableHead>
						<TableHead>Partition</TableHead>
						<TableHead>Start Time</TableHead>
						<TableHead>End Time</TableHead>
						<TableHead>Duration</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{#each mockReservations as reservation}
						{@const active = isActive(reservation.start_time.number, reservation.end_time.number)}
						<TableRow>
							<TableCell class="font-medium">{reservation.name}</TableCell>
							<TableCell>
								{#if active}
									<Badge variant="default" class="bg-green-500">Active</Badge>
								{:else if reservation.end_time.number < Math.floor(Date.now() / 1000)}
									<Badge variant="outline">Expired</Badge>
								{:else}
									<Badge variant="secondary">Scheduled</Badge>
								{/if}
							</TableCell>
							<TableCell>
								<div class="flex flex-wrap gap-1">
									{#each reservation.flags as flag}
										<Badge variant="outline" class="text-xs">{flag}</Badge>
									{/each}
								</div>
							</TableCell>
							<TableCell>
								<span class="font-mono text-sm">{reservation.node_count}</span>
							</TableCell>
							<TableCell>
								<span class="font-mono text-sm">{reservation.core_count || '-'}</span>
							</TableCell>
							<TableCell>
								<Badge variant="outline" class="text-xs">
									{reservation.partition || 'any'}
								</Badge>
							</TableCell>
							<TableCell class="text-muted-foreground">
								{formatTime(reservation.start_time.number)}
							</TableCell>
							<TableCell class="text-muted-foreground">
								{formatTime(reservation.end_time.number)}
							</TableCell>
							<TableCell>
								{getDuration(reservation.start_time.number, reservation.end_time.number)}
							</TableCell>
						</TableRow>
					{/each}
				</TableBody>
			</Table>
		</CardContent>
	</Card>

	<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
		{#each mockReservations as reservation}
			{@const active = isActive(reservation.start_time.number, reservation.end_time.number)}
			<Card>
				<CardHeader class="pb-2">
					<div class="flex items-center justify-between">
						<CardTitle class="text-lg">{reservation.name}</CardTitle>
						{#if active}
							<span class="flex h-2 w-2">
								<span
									class="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"
								></span>
								<span class="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
							</span>
						{/if}
					</div>
				</CardHeader>
				<CardContent class="space-y-3">
					<div class="flex justify-between text-sm">
						<span class="text-muted-foreground">Nodes</span>
						<span class="font-medium">{reservation.node_count}</span>
					</div>
					{#if reservation.core_count}
						<div class="flex justify-between text-sm">
							<span class="text-muted-foreground">Cores</span>
							<span class="font-medium">{reservation.core_count}</span>
						</div>
					{/if}
					<div class="flex justify-between text-sm">
						<span class="text-muted-foreground">Account</span>
						<span class="font-medium">{reservation.accounts || '-'}</span>
					</div>
					{#if reservation.users}
						<div class="flex justify-between text-sm">
							<span class="text-muted-foreground">Users</span>
							<span class="font-medium">{reservation.users}</span>
						</div>
					{/if}
					{#if reservation.tres}
						<div class="flex justify-between text-sm">
							<span class="text-muted-foreground">TRES</span>
							<span class="font-mono text-xs">{reservation.tres}</span>
						</div>
					{/if}
				</CardContent>
			</Card>
		{/each}
	</div>
</div>
