<script lang="ts">
	import type { PageData } from '../../../../.svelte-kit/types/src/routes';
	// import { page } from '$app/state';

	let { data }: { data: PageData } = $props();
	// const user = $derived(data.user);

</script>

<main class="container page">
	<header class="page-header">
		<h1>Members</h1>
		<p>{data.users.length} {data.users.length === 1 ? 'member' : 'members'}</p>
	</header>

	{#if data.users.length === 0}
		<p class="empty">No members yet. <a href="/signup">Be the first!</a></p>
	{:else}
		<ul class="user-grid" role="list">
			{#each data.users as user (user.id)}
				<li>
					<a href="/(admin)/users/{user.id}" class="user-card">
						<div class="user-avatar">
							{#if user.image}
								<img src={user.image} alt="{user.name}'s avatar" />
							{:else}
								<span class="user-avatar-initials">{(user.name || '?')[0].toUpperCase()}</span>
							{/if}
						</div>
						<div class="user-info">
							<p class="user-name">{user.name}</p>
							<p class="user-since">Joined {new Date(user.createdAt).toLocaleDateString()}</p>
						</div>
					</a>
				</li>
			{/each}
		</ul>
	{/if}
</main>

<style lang="scss">
	.page {
		padding-top: 3rem;
		padding-bottom: 3rem;
	}

	.page-header {
		margin-bottom: 2rem;

		h1 {
			font-size: 1.75rem;
			font-weight: 700;
		}

		p {
			color: var(--color-text-muted);
			font-size: 0.9rem;
			margin-top: 0.25rem;
		}
	}

	.empty {
		color: var(--color-text-muted);
	}

	.user-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
		gap: 1rem;
		padding: 0;
	}

	.user-card {
		display: flex;
		align-items: center;
		gap: 1rem;
		padding: 1.25rem;
		background: var(--color-bg);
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
	}

	.user-avatar {
		width: 48px;
		height: 48px;
		border-radius: 50%;
		overflow: hidden;
		background: var(--color-primary);
		flex-shrink: 0;
		display: flex;
		align-items: center;
		justify-content: center;

		img {
			width: 100%;
			height: 100%;
			object-fit: cover;
		}
	}

	.user-avatar-initials {
		color: white;
		font-weight: 600;
		font-size: 1.1rem;
	}

	.user-name {
		font-weight: 500;
		color: var(--color-text);
		font-size: 0.95rem;
	}

	.user-since {
		font-size: 0.8rem;
		color: var(--color-text-muted);
		margin-top: 0.15rem;
	}
</style>
