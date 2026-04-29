<script lang="ts">
	import { theme, toggleTheme, type Theme } from "$lib/theme";
	import { Sun, Moon } from "@lucide/svelte";

	let currentTheme = $state<Theme>("light");

	$effect(() => {
		currentTheme = $theme;
	});
</script>

<button
	onclick={toggleTheme}
	class="inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
	aria-label="Toggle theme"
>
	{#if currentTheme === "dark"}
		<Sun class="h-5 w-5" />
	{:else}
		<Moon class="h-5 w-5" />
	{/if}
</button>
