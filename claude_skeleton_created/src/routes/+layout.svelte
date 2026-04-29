<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import { page } from '$app/state';
	import ThemeToggle from '$lib/components/theme-toggle.svelte';
	import LayoutDashboard from 'lucide-svelte/icons/layout-dashboard';
	import Server from 'lucide-svelte/icons/server';
	import ListTodo from 'lucide-svelte/icons/list-todo';
	import Layers from 'lucide-svelte/icons/layers';
	import CalendarClock from 'lucide-svelte/icons/calendar-clock';
	import Building2 from 'lucide-svelte/icons/building-2';
	import Users from 'lucide-svelte/icons/users';
	import Cpu from 'lucide-svelte/icons/cpu';
	import Link from 'lucide-svelte/icons/link';
	import Network from 'lucide-svelte/icons/network';
	import KeyRound from 'lucide-svelte/icons/key-round';
	import Tag from 'lucide-svelte/icons/tag';
	import Shield from 'lucide-svelte/icons/shield';

	let { children } = $props();

	const navGroups = [
		{
			items: [
				{ href: '/', label: 'Dashboard', icon: LayoutDashboard },
				{ href: '/clusters', label: 'Clusters', icon: Network },
			],
		},
		{
			label: 'Resources',
			items: [
				{ href: '/nodes', label: 'Nodes', icon: Server },
				{ href: '/jobs', label: 'Jobs', icon: ListTodo },
				{ href: '/partitions', label: 'Partitions', icon: Layers },
				{ href: '/reservations', label: 'Reservations', icon: CalendarClock },
				{ href: '/licenses', label: 'Licenses', icon: KeyRound },
				{ href: '/qos', label: 'QoS', icon: Shield },
			],
		},
		{
			label: 'Accounting',
			items: [
				{ href: '/accounts', label: 'Accounts', icon: Building2 },
				{ href: '/users', label: 'Users', icon: Users },
				{ href: '/tres', label: 'TRES', icon: Cpu },
				{ href: '/associations', label: 'Associations', icon: Link },
				{ href: '/wckeys', label: 'WC Keys', icon: Tag },
			],
		},
	];

	let sidebarOpen = $state(true);
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<div class="flex h-screen overflow-hidden">
	<aside class="{sidebarOpen ? 'w-64' : 'w-0'} transition-all duration-200 border-r bg-sidebar-background flex flex-col shrink-0 overflow-hidden">
		<div class="p-4 border-b">
			<h1 class="text-lg font-bold text-sidebar-foreground">Slurm Dashboard</h1>
			<p class="text-xs text-muted-foreground">REST API v0.0.44</p>
		</div>
		<nav class="flex-1 overflow-y-auto p-2 space-y-4">
			{#each navGroups as group}
				<div>
					{#if group.label}
						<h2 class="px-3 mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{group.label}</h2>
					{/if}
					{#each group.items as item}
						{@const active = item.href === '/' ? page.url.pathname === '/' : page.url.pathname.startsWith(item.href)}
						<a
							href={item.href}
							class="flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors {active
								? 'bg-sidebar-accent text-sidebar-accent-foreground font-medium'
								: 'text-sidebar-foreground hover:bg-sidebar-accent/50'}"
						>
							<item.icon size={18} />
							{item.label}
						</a>
					{/each}
				</div>
			{/each}
		</nav>
	</aside>

	<div class="flex-1 flex flex-col overflow-hidden">
		<header class="h-14 border-b flex items-center px-4 gap-4 shrink-0">
			<button
				onclick={() => sidebarOpen = !sidebarOpen}
				class="p-2 hover:bg-accent rounded-md text-muted-foreground"
				aria-label="Toggle sidebar"
			>
				<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" x2="21" y1="6" y2="6"/><line x1="3" x2="21" y1="12" y2="12"/><line x1="3" x2="21" y1="18" y2="18"/></svg>
			</button>
			<span class="text-sm font-medium text-muted-foreground">Cluster: hpc01</span>
			<div class="ml-auto">
				<ThemeToggle />
			</div>
		</header>
		<main class="flex-1 overflow-y-auto p-6">
			{@render children()}
		</main>
	</div>
</div>
