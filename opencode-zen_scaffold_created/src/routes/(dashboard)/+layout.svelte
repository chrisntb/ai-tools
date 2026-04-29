<script lang="ts">
	import { page } from '$app/stores';
	import { cn } from '$lib/utils.js';
	import {
		LayoutDashboard,
		Server,
		Briefcase,
		Layers,
		CalendarClock,
		Activity,
		Network
	} from '@lucide/svelte';

	let { children } = $props();

	const navItems = [
		{ href: '/', label: 'Overview', icon: LayoutDashboard },
		{ href: '/nodes', label: 'Nodes', icon: Server },
		{ href: '/jobs', label: 'Jobs', icon: Briefcase },
		{ href: '/partitions', label: 'Partitions', icon: Layers },
		{ href: '/reservations', label: 'Reservations', icon: CalendarClock }
	];
</script>

<div class="flex h-screen bg-background">
	<aside class="hidden w-64 border-r border-border bg-sidebar lg:block">
		<div class="flex h-16 items-center border-b border-border px-6">
			<Network class="mr-2 size-6 text-primary" />
			<span class="text-lg font-semibold">Slurm Dashboard</span>
		</div>
		<nav class="space-y-1 p-4">
			{#each navItems as item}
				{@const isActive = $page.url.pathname === item.href}
				<a
					href={item.href}
					class={cn(
						'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
						isActive
							? 'bg-sidebar-accent text-sidebar-accent-foreground'
							: 'text-sidebar-foreground hover:bg-sidebar-accent/50'
					)}
				>
					<item.icon class="size-4" />
					{item.label}
				</a>
			{/each}
		</nav>
		<div class="absolute right-0 bottom-4 left-0 px-4">
			<div class="rounded-lg bg-muted/50 p-3">
				<div class="flex items-center gap-2 text-xs text-muted-foreground">
					<Activity class="size-3" />
					<span>Cluster: hpc01</span>
				</div>
				<div class="mt-1 text-xs text-muted-foreground">
					Status: <span class="text-green-600 dark:text-green-400">Online</span>
				</div>
			</div>
		</div>
	</aside>

	<main class="flex flex-1 flex-col overflow-hidden">
		<header class="flex h-16 items-center border-b border-border bg-background px-6">
			<h1 class="text-xl font-semibold">Cluster Administration</h1>
			<div class="ml-auto flex items-center gap-4">
				<span class="text-sm text-muted-foreground">Last updated: just now</span>
			</div>
		</header>
		<div class="flex-1 overflow-auto p-6">
			{@render children()}
		</div>
	</main>
</div>
