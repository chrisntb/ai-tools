<script lang="ts">
	import { browser } from '$app/environment';
	import Moon from '@lucide/svelte/icons/moon';
	import Sun from '@lucide/svelte/icons/sun';
	import { Switch } from '$lib/components/ui/switch/index.js';
	import { onMount } from 'svelte';

	const STORAGE_KEY = 'slurm-theme';

	let dark = $state(false);
	let hydrated = $state(false);

	onMount(() => {
		dark = document.documentElement.classList.contains('dark');
		hydrated = true;
	});

	$effect(() => {
		if (!browser || !hydrated) return;
		document.documentElement.classList.toggle('dark', dark);
		localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light');
	});
</script>

<div
	class="flex items-center gap-2 rounded-lg border bg-background/80 px-3 py-1.5 shadow-xs backdrop-blur-sm"
	role="group"
	aria-label="Color theme"
>
	<Sun class="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
	{#if hydrated}
		<Switch bind:checked={dark} aria-label="Use dark theme" size="sm" />
	{:else}
		<div class="h-[14px] w-6 shrink-0 animate-pulse rounded-full bg-muted" aria-hidden="true"></div>
	{/if}
	<Moon class="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
</div>
