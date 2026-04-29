import { writable, get } from "svelte/store";
import { browser } from "$app/environment";

export type Theme = "dark" | "light";

function getInitialTheme(): Theme {
	if (browser) {
		const stored = localStorage.getItem("theme") as Theme | null;
		if (stored) return stored;
		return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
	}
	return "light";
}

export const theme = writable<Theme>(getInitialTheme());

if (browser) {
	theme.subscribe((value) => {
		document.documentElement.classList.toggle("dark", value === "dark");
		localStorage.setItem("theme", value);
		document.cookie = `theme=${value};path=/;max-age=31536000`;
	});
}

export function toggleTheme() {
	const current = get(theme);
	theme.set(current === "dark" ? "light" : "dark");
}
