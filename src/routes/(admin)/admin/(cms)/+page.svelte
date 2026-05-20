<script lang="ts">
	import type { PageData } from './$types';
	import { resolve } from '$app/paths';

	let { data }: { data: PageData } = $props();

	const publishedNav = $derived(data.publicNav);
</script>

<div class="dash-page">
	<header class="dash-header">
		<h1>Dashboard</h1>
	</header>

	<div class="dash-cards">
		<a href={resolve('/admin/navigations')} class="dash-card">
			<span class="dash-card-icon">☰</span>
			<div>
				<h2>Navigation</h2>
				<p>
					{#if publishedNav}
						Active: <strong>{publishedNav.name}</strong>
					{:else}
						No navigation published yet
					{/if}
				</p>
			</div>
		</a>
	</div>
</div>

<style lang="scss">
	.dash-page {
		padding: 2.5rem;
	}

	.dash-header {
		margin-bottom: 2rem;

		h1 {
			font-size: 1.5rem;
			font-weight: 700;
			color: var(--color-text);
		}
	}

	.dash-cards {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
		gap: 1rem;
	}

	.dash-card {
		display: flex;
		align-items: center;
		gap: 1.25rem;
		padding: 1.5rem;
		background: white;
		border: 1px solid var(--color-border);
		border-radius: var(--radius);
		box-shadow: var(--shadow);
		text-decoration: none;
		transition:
			box-shadow 0.15s,
			border-color 0.15s;

		&:hover {
			box-shadow: var(--shadow-md);
			border-color: var(--color-primary);
			text-decoration: none;
		}

		h2 {
			font-size: 1rem;
			font-weight: 600;
			color: var(--color-text);
			margin-bottom: 0.3rem;
		}

		p {
			font-size: 0.875rem;
			color: var(--color-text-muted);
		}
	}

	.dash-card-icon {
		font-size: 1.5rem;
		width: 2.5rem;
		height: 2.5rem;
		background: #eff6ff;
		border-radius: var(--radius);
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		color: var(--color-primary);
	}
</style>
