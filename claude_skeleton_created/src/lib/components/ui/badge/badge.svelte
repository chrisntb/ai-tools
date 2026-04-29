<script lang="ts">
	import { cn } from "$lib/utils";
	import type { Snippet } from "svelte";
	import type { HTMLAttributes } from "svelte/elements";

	let {
		class: className,
		variant = "default",
		children,
		...restProps
	}: HTMLAttributes<HTMLDivElement> & {
		variant?: "default" | "secondary" | "destructive" | "outline";
		children?: Snippet;
	} = $props();

	const variants: Record<string, string> = {
		default: "border-transparent bg-primary text-primary-foreground shadow",
		secondary: "border-transparent bg-secondary text-secondary-foreground",
		destructive: "border-transparent bg-destructive text-white shadow",
		outline: "text-foreground",
	};
</script>

<div
	class={cn(
		"inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors",
		variants[variant],
		className
	)}
	{...restProps}
>
	{@render children?.()}
</div>
