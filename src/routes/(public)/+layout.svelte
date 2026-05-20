<script lang="ts">
	import Navigation from '$lib/components/navigation/navigation.svelte';
	import { locales, localizeHref } from '$lib/paraglide/runtime';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import type { Pathname } from '$app/types';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>
<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<div class="base-grid main-layout">
	<Navigation />
	<main class="main-content">
		{@render children()}
	</main>
</div>

<div style="display:none">
	{#each locales as locale (locale)}
		<a href={resolve(localizeHref(page.url.pathname, { locale }) as Pathname)}>{locale}</a>
	{/each}
</div>

<style>
	.main-content {
		grid-column: 2 / -2;
		grid-row: 2;
	}
</style>
