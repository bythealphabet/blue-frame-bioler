<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';

	const publicNav = $derived(page.data.publicNav);
</script>

<nav class="nav base-grid">
	<div class="nav-inner base-grid">
		<a href={resolve('/')} class="nav-logo">BlueFrame</a>
		{#if publicNav && publicNav.items.length > 0}
			<div class="nav-links">
				{#each publicNav.items as item (item.href)}
					<a href={item.href} class="nav-link">{item.label}</a>
				{/each}
			</div>
		{/if}
	</div>
</nav>

<style lang="scss">
	.nav {
		background: var(--color-bg);
		border-bottom: 1px solid var(--color-border);
		position: sticky;
		top: 0;
		z-index: 100;

		grid-column: 1 / -1;
		grid-row: 1;
	}

	.nav-inner {
		height: 60px;

		grid-column: 1 / -1;
	}

	.nav-logo {
		font-weight: 700;
		font-size: 2rem;
		color: var(--color-primary);
		text-decoration: none;

		grid-column: 2;
		align-self: center;

		@media (min-width: 900px) {
			font-size: 2.8rem;
		}
	}

	.nav-links {
		display: flex;
		align-items: center;
		justify-content: flex-end;
		gap: 1.5rem;

		grid-column: 5 / -2;

		@media (min-width: 900px) {
			grid-column: 10 / -2;
		}
	}

	.nav-link {
		color: var(--color-text-muted);
		font-size: 1.4rem;

		&:hover {
			color: var(--color-text);
			text-decoration: none;
		}

		@media (min-width: 900px) {
			font-size: 1.8rem;
		}
	}
</style>
