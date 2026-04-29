<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import * as Sidebar from '$lib/components/ui/sidebar/index.js';
	import AppSidebar from '$lib/components/app-sidebar.svelte';

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<!-- We ensure min-h-screen dark mode styling -->
<div class="h-full bg-background font-sans antialiased dark:bg-zinc-950 dark:text-zinc-50">
	<Sidebar.Provider>
		<AppSidebar />
		<Sidebar.Inset>
			<header class="flex h-14 shrink-0 items-center justify-between border-b px-4 lg:h-[60px]">
				<div class="flex items-center gap-2">
					<Sidebar.Trigger class="-ml-1" />
					<div class="h-4 w-px bg-border"></div>
					<nav aria-label="Breadcrumb">
						<!-- Breadcrumb logic can go here -->
					</nav>
				</div>
			</header>
			<main class="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
				{@render children()}
			</main>
		</Sidebar.Inset>
	</Sidebar.Provider>
</div>
