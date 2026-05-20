<script lang="ts">
	import { page } from '$app/state';

	const user = $derived(page.data.user);
</script>

<section class="hero">
	<div class="hero-content">
		{#if user}
			<h1>Welcome back, {user.name}</h1>
			<p>Manage your profile and explore other members.</p>
			<div class="hero-actions">
				<a href="/(admin)/users/{user.id}" class="btn btn--primary">My Profile</a>
				<a href="/users" class="btn btn--outline">Browse Users</a>
			</div>
		{:else}
			<h1>BlueFrame Boilerplate</h1>
			<p>A SvelteKit starter with authentication, database, and i18n built in.</p>
			<div class="hero-actions">
				<a href="/signup" class="btn btn--primary">Get Started</a>
				<a href="/users" class="btn btn--outline">Browse Users</a>
			</div>
		{/if}
	</div>
</section>

<section class="features">
	<div class="container">
		<h2>What's included</h2>
		<ul class="feature-grid" role="list">
			<li class="feature-card">
				<h3>Authentication</h3>
				<p>Sign up, sign in, and protected routes via Better Auth.</p>
			</li>
			<li class="feature-card">
				<h3>Database</h3>
				<p>MongoDB with Mongoose models and a clean repository pattern.</p>
			</li>
			<li class="feature-card">
				<h3>Internationalisation</h3>
				<p>Paraglide.js with four languages wired through SvelteKit middleware.</p>
			</li>
			<li class="feature-card">
				<h3>Testing</h3>
				<p>Vitest with browser support for unit and component tests.</p>
			</li>
		</ul>
	</div>
</section>

<style lang="scss">
	.hero {
		background: var(--color-bg-alt);
		padding: 6rem 1.5rem;
		text-align: center;
	}

	.hero-content {
		max-width: 620px;
		margin: 0 auto;

		h1 {
			font-size: clamp(2rem, 5vw, 3rem);
			font-weight: 700;
			margin-bottom: 1rem;
			color: var(--color-text);
		}

		p {
			font-size: 1.1rem;
			color: var(--color-text-muted);
			margin-bottom: 2rem;
		}
	}

	.hero-actions {
		display: flex;
		gap: 1rem;
		justify-content: center;
		flex-wrap: wrap;
	}

	.features {
		padding: 5rem 0;
	}

	.features h2 {
		font-size: 1.75rem;
		font-weight: 700;
		margin-bottom: 2.5rem;
		text-align: center;
	}

	.feature-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
		gap: 1.5rem;
		padding: 0;
	}

	.feature-card {
		background: var(--color-bg-alt);
		border: 1px solid var(--color-border);
		border-radius: var(--radius);
		padding: 1.5rem;

		h3 {
			font-size: 1rem;
			font-weight: 600;
			margin-bottom: 0.5rem;
		}

		p {
			font-size: 0.9rem;
			color: var(--color-text-muted);
			line-height: 1.5;
		}
	}
</style>
