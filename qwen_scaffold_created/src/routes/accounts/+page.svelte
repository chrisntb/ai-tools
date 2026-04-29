<script lang="ts">
	import {
		Card,
		CardContent,
		CardHeader,
		CardTitle
	} from '$lib/components/ui/card';
	import { Badge } from '$lib/components/ui/badge';
	import { Tabs, TabsContent, TabsList, TabsTrigger } from '$lib/components/ui/tabs';
	import { accounts } from '$lib/mock-data/accounts';
	import { users } from '$lib/mock-data/users';
	import { Briefcase, Users } from '@lucide/svelte';
	import ThemeToggle from '$lib/components/ThemeToggle.svelte';

	function adminBadge(level: string) {
		if (level === 'Administrator') return { label: level, variant: 'destructive' as const };
		if (level === 'Operator') return { label: level, variant: 'default' as const };
		return { label: level, variant: 'secondary' as const };
	}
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
			<a href="/reservations" class="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground">Reservations</a>
			<a href="/accounts" class="rounded-md px-3 py-2 text-sm font-medium text-foreground bg-accent">Accounts & Users</a>
		</nav>
	</aside>

	<!-- Main Content -->
	<main class="flex-1 p-8">
		<div class="mx-auto max-w-7xl">
			<div class="mb-6">
				<h1 class="text-3xl font-bold tracking-tight">Accounts & Users</h1>
				<p class="mt-2 text-muted-foreground">Accounting accounts and user management</p>
			</div>

			<!-- Summary Cards -->
			<div class="grid gap-4 md:grid-cols-2 mb-6">
				<Card>
					<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle class="text-sm font-medium">Accounts</CardTitle>
						<Briefcase class="h-4 w-4 text-muted-foreground" />
					</CardHeader>
					<CardContent><div class="text-2xl font-bold">{accounts.length}</div></CardContent>
				</Card>
				<Card>
					<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle class="text-sm font-medium">Users</CardTitle>
						<Users class="h-4 w-4 text-muted-foreground" />
					</CardHeader>
					<CardContent><div class="text-2xl font-bold">{users.length}</div></CardContent>
				</Card>
			</div>

			<Tabs value="accounts">
				<div class="mb-4">
					<TabsList>
						<TabsTrigger value="accounts">Accounts</TabsTrigger>
						<TabsTrigger value="users">Users</TabsTrigger>
					</TabsList>
				</div>

				<!-- Accounts Tab -->
				<TabsContent value="accounts">
					<div class="rounded-md border">
						<table class="w-full text-sm">
							<thead class="bg-muted">
								<tr>
									<th class="px-4 py-2 text-left font-medium">Name</th>
									<th class="px-4 py-2 text-left font-medium">Organization</th>
									<th class="px-4 py-2 text-left font-medium">Description</th>
									<th class="px-4 py-2 text-left font-medium">Parent Account</th>
								</tr>
							</thead>
							<tbody>
								{#each accounts as account}
									<tr class="border-t hover:bg-muted/50">
										<td class="px-4 py-2 font-mono font-medium">{account.name}</td>
										<td class="px-4 py-2">{account.organization}</td>
										<td class="px-4 py-2 text-muted-foreground">{account.description}</td>
										<td class="px-4 py-2">
											{#if account.parent_account}
												<span class="font-mono">{account.parent_account}</span>
											{:else}
												<span class="text-muted-foreground">-</span>
											{/if}
										</td>
									</tr>
								{/each}
							</tbody>
						</table>
					</div>
				</TabsContent>

				<!-- Users Tab -->
				<TabsContent value="users">
					<div class="rounded-md border">
						<table class="w-full text-sm">
							<thead class="bg-muted">
								<tr>
									<th class="px-4 py-2 text-left font-medium">Name</th>
									<th class="px-4 py-2 text-left font-medium">Email</th>
									<th class="px-4 py-2 text-left font-medium">Default Account</th>
									<th class="px-4 py-2 text-left font-medium">Admin Level</th>
								</tr>
							</thead>
							<tbody>
								{#each users as user}
									{@const badge = adminBadge(user.admin_level)}
									<tr class="border-t hover:bg-muted/50">
										<td class="px-4 py-2 font-mono font-medium">{user.name}</td>
										<td class="px-4 py-2 text-muted-foreground">{user.emails[0] || '-'}</td>
										<td class="px-4 py-2">{user.default_account}</td>
										<td class="px-4 py-2">
											<Badge variant={badge.variant}>{badge.label}</Badge>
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
