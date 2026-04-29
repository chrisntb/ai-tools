<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import {
		LayoutDashboard,
		Network,
		Server,
		ListTodo,
		Layers,
		CalendarClock,
		Sun,
		Moon,
		PanelLeftClose,
		PanelLeftOpen,
		CircleUser,
		LogOut,
		Briefcase,
		User,
		KeyRound,
		Stethoscope,
		Blocks,
		ScrollText,
		ShieldCheck
	} from '@lucide/svelte';
	import { page } from '$app/state';
	import { ModeWatcher, toggleMode } from 'mode-watcher';
	import { Button } from '$lib/components/ui/button/index.js';
	import { Separator } from '$lib/components/ui/separator/index.js';

	let { children } = $props();
	let collapsed = $state(false);

	type NavItem = { href: string; label: string; icon: typeof LayoutDashboard };
	type NavGroup = { label: string; items: NavItem[] };

	const navGroups: NavGroup[] = [
		{
			label: 'Overview',
			items: [
				{ href: '/', label: 'Dashboard', icon: LayoutDashboard },
				{ href: '/clusters', label: 'Clusters', icon: Network }
			]
		},
		{
			label: 'Resources',
			items: [
				{ href: '/nodes', label: 'Nodes', icon: Server },
				{ href: '/jobs', label: 'Jobs', icon: ListTodo },
				{ href: '/partitions', label: 'Partitions', icon: Layers },
				{ href: '/reservations', label: 'Reservations', icon: CalendarClock },
				{ href: '/tres', label: 'TRES', icon: Blocks },
				{ href: '/licenses', label: 'Licenses', icon: ScrollText }
			]
		},
		{
			label: 'Accounting',
			items: [
				{ href: '/accounts', label: 'Accounts', icon: Briefcase },
				{ href: '/users', label: 'Users', icon: User },
				{ href: '/wckeys', label: 'WCKeys', icon: KeyRound },
				{ href: '/qos', label: 'QoS', icon: ShieldCheck }
			]
		},
		{
			label: 'System',
			items: [{ href: '/diagnostics', label: 'Diagnostics', icon: Stethoscope }]
		}
	];

	function isActive(href: string): boolean {
		if (href === '/') return page.url.pathname === '/';
		return page.url.pathname.startsWith(href);
	}
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<ModeWatcher />

<div class="flex h-screen bg-background">
	<aside
		class="flex flex-col border-r border-border bg-sidebar transition-[width] duration-200 {collapsed
			? 'w-14'
			: 'w-60'}"
	>
		<div class="flex h-14 items-center border-b border-border {collapsed ? 'justify-center px-2' : 'gap-2 px-4'}">
			<Server class="h-5 w-5 shrink-0 text-primary" />
			{#if !collapsed}
				<span class="text-lg font-semibold text-sidebar-foreground truncate">Slurm Dashboard</span>
			{/if}
		</div>

		<nav class="flex-1 overflow-y-auto p-2">
			{#each navGroups as group, i}
				{#if i > 0}
					<Separator class="my-2" />
				{/if}
				{#if !collapsed}
					<p class="mb-1 px-3 pt-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
						{group.label}
					</p>
				{/if}
				<div class="space-y-0.5">
					{#each group.items as item}
						<a
							href={item.href}
							title={collapsed ? item.label : undefined}
							class="flex items-center rounded-md text-sm font-medium transition-colors {collapsed
								? 'justify-center p-2'
								: 'gap-3 px-3 py-2'} {isActive(item.href)
								? 'bg-sidebar-accent text-sidebar-accent-foreground'
								: 'text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground'}"
						>
							<item.icon class="h-4 w-4 shrink-0" />
							{#if !collapsed}
								{item.label}
							{/if}
						</a>
					{/each}
				</div>
			{/each}
		</nav>

		<div class="border-t border-border {collapsed ? 'flex flex-col items-center gap-2 p-2' : 'p-3'}">
			<div class="flex items-center {collapsed ? 'justify-center' : 'gap-3 rounded-md px-2 py-2'}">
				<div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
					<CircleUser class="h-5 w-5 text-primary" />
				</div>
				{#if !collapsed}
					<div class="flex-1 truncate">
						<p class="text-sm font-medium text-sidebar-foreground truncate">sysadmin</p>
						<p class="text-xs text-muted-foreground truncate">admin@hpc01</p>
					</div>
					<Button onclick={() => {}} variant="ghost" size="icon" class="h-7 w-7 shrink-0" title="Sign out">
						<LogOut class="h-4 w-4" />
						<span class="sr-only">Sign out</span>
					</Button>
				{/if}
			</div>

			<div class="mt-2 flex {collapsed ? 'flex-col' : 'justify-between'} items-center gap-1">
				{#if !collapsed}
					<span class="text-xs text-muted-foreground truncate">hpc01 &middot; Slurm 23.11.4</span>
				{/if}
				<div class="flex {collapsed ? 'flex-col' : ''} gap-1">
					<Button onclick={toggleMode} variant="outline" size="icon" class="h-7 w-7">
						<Sun class="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
						<Moon class="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
						<span class="sr-only">Toggle theme</span>
					</Button>
					<Button onclick={() => (collapsed = !collapsed)} variant="outline" size="icon" class="h-7 w-7">
						{#if collapsed}
							<PanelLeftOpen class="h-[1.2rem] w-[1.2rem]" />
						{:else}
							<PanelLeftClose class="h-[1.2rem] w-[1.2rem]" />
						{/if}
						<span class="sr-only">Toggle sidebar</span>
					</Button>
				</div>
			</div>
		</div>
	</aside>
	<main class="flex-1 overflow-auto p-6">
		{@render children()}
	</main>
</div>
