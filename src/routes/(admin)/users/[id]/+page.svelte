<script lang="ts">
	import { page } from '$app/state';
	import type { PageData } from '../../../../../.svelte-kit/types/src/routes';

	let { data }: { data: PageData } = $props();

	const currentUser = $derived(page.data.user);
	const isOwnProfile = $derived(currentUser?.id === data.profile.id);
</script>

<main class="container page">
	<div class="profile-card">
		<div class="profile-avatar">
			{#if data.profile.image}
				<img src={data.profile.image} alt="{data.profile.name}'s avatar" />
			{:else}
				<span class="profile-avatar-initials">{(data.profile.name || '?')[0].toUpperCase()}</span>
			{/if}
		</div>

		<div class="profile-info">
			<h1>{data.profile.name}</h1>
			<p class="profile-email">{data.profile.email}</p>
			<p class="profile-since">
				Member since {new Date(data.profile.createdAt).toLocaleDateString('en-US', {
					year: 'numeric',
					month: 'long',
					day: 'numeric'
				})}
			</p>
		</div>

		{#if isOwnProfile}
			<div class="profile-actions">
				<a href="/(admin)/users/{data.profile.id}/edit" class="btn btn--outline">Edit Profile</a>
			</div>
		{/if}
	</div>
</main>

<style lang="scss">
	.page {
		padding-top: 3rem;
		padding-bottom: 3rem;
	}

	.profile-card {
		background: var(--color-bg);
		border: 1px solid var(--color-border);
		border-radius: var(--radius);
		padding: 2.5rem;
		max-width: 560px;
		box-shadow: var(--shadow-md);
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		gap: 1.25rem;
	}

	.profile-avatar {
		width: 96px;
		height: 96px;
		border-radius: 50%;
		overflow: hidden;
		background: var(--color-primary);
		display: flex;
		align-items: center;
		justify-content: center;

		img {
			width: 100%;
			height: 100%;
			object-fit: cover;
		}
	}

	.profile-avatar-initials {
		color: white;
		font-size: 2rem;
		font-weight: 700;
	}

	.profile-info {
		h1 {
			font-size: 1.5rem;
			font-weight: 700;
		}
	}

	.profile-email {
		color: var(--color-text-muted);
		font-size: 0.95rem;
		margin-top: 0.3rem;
	}

	.profile-since {
		color: var(--color-text-muted);
		font-size: 0.85rem;
		margin-top: 0.2rem;
	}

	.profile-actions {
		display: flex;
		gap: 0.75rem;
		flex-wrap: wrap;
		justify-content: center;
	}
</style>
