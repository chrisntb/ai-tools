<script lang="ts">
	import ThemeToggle from '$lib/components/theme-toggle.svelte';
	import favicon from '$lib/assets/favicon.svg';
	import './layout.css';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>
<div class="relative min-h-screen">
	<div class="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-end p-3 sm:p-4">
		<div class="pointer-events-auto">
			<ThemeToggle />
		</div>
	</div>
	{@render children()}
</div>
