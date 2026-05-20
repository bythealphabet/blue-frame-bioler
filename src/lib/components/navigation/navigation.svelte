<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';

	const user = $derived(page.data.user);
</script>

<nav class="nav base-grid">
	<div class="nav-inner base-grid">
		<a href={resolve('/')} class="nav-logo">BlueFrame</a>
		<div class="nav-links">
			{#if user}
				<a href={resolve(`/users/${user.id}`)} class="nav-username">{user.name}</a>
				<a href={resolve('/users')} class="nav-link">Users</a>
				<form method="POST" action="/signout">
					<button type="submit" class="nav-signout">Sign Out</button>
				</form>
			{:else}
				<a href={resolve('/users')} class="nav-link">Users</a>
				<a href={resolve('/signin')} class="nav-link">Sign In</a>
				<a href={resolve('/signup')} class="nav-link nav-link-cta">Sign Up</a>
			{/if}
		</div>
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

		grid-column: 5/ -2;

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

	.nav-link-cta {
		background: var(--color-primary);
		color: white;
		padding: 0.4rem 1rem;
		border-radius: var(--radius);

		&:hover {
			background: var(--color-primary-dark);
			text-decoration: none;
		}
	}

	.nav-username {
		color: var(--color-text);
		font-weight: 500;
		font-size: 0.9rem;

		&:hover {
			text-decoration: underline;
		}
	}

	.nav-signout {
		background: none;
		border: 1px solid var(--color-border);
		color: var(--color-text-muted);
		padding: 0.35rem 0.9rem;
		border-radius: var(--radius);
		font-size: 0.9rem;

		&:hover {
			border-color: var(--color-text-muted);
			color: var(--color-text);
		}
	}
</style>
