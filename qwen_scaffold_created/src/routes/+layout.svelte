<script lang="ts">
	import './layout.css';
	import '@fontsource-variable/inter';
	import favicon from '$lib/assets/favicon.svg';
	import ThemeToggle from '$lib/components/ThemeToggle.svelte';
	import { page } from '$app/stores';

	let { children } = $props();

	$effect(() => {
		const t = $page.data.theme as string;
		if (t === "dark") {
			document.documentElement.classList.add("dark");
		} else {
			document.documentElement.classList.remove("dark");
		}
	});
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<div class="min-h-screen bg-background font-sans antialiased">
	{@render children()}
</div>
