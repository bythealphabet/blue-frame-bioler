<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData, PageData } from '../../../../../../.svelte-kit/types/src/routes';

	let { data, form }: { data: PageData; form: ActionData } = $props();

	let showDeleteConfirm = $state(false);
</script>

<main class="container page">
	<div class="edit-card">
		<header class="edit-header">
			<h1>Edit Profile</h1>
			<a href="/(admin)/users/{data.profile.id}" class="btn btn--outline">Cancel</a>
		</header>

		{#if form?.message}
			<p class="alert alert--error">{form.message}</p>
		{/if}

		<form method="POST" action="?/update" use:enhance>
			<div class="form-field">
				<label for="name">Name</label>
				<input id="name" name="name" type="text" required value={data.profile.name} />
			</div>
			<div class="form-field">
				<label for="image">Avatar URL</label>
				<input
					id="image"
					name="image"
					type="url"
					value={data.profile.image ?? ''}
					placeholder="https://..."
				/>
			</div>
			<button type="submit" class="btn btn--primary">Save Changes</button>
		</form>

		<section class="danger-zone">
			<h2>Danger Zone</h2>
			{#if showDeleteConfirm}
				<p class="danger-warning">This cannot be undone. Your account will be permanently deleted.</p>
				<form method="POST" action="?/delete" use:enhance>
					<div class="danger-actions">
						<button type="submit" class="btn btn--danger">Yes, delete my account</button>
						<button
							type="button"
							class="btn btn--outline"
							onclick={() => (showDeleteConfirm = false)}
						>
							Cancel
						</button>
					</div>
				</form>
			{:else}
				<button type="button" class="btn btn--danger" onclick={() => (showDeleteConfirm = true)}>
					Delete Account
				</button>
			{/if}
		</section>
	</div>
</main>

<style lang="scss">
	.page {
		padding-top: 3rem;
		padding-bottom: 3rem;
	}

	.edit-card {
		background: var(--color-bg);
		border: 1px solid var(--color-border);
		border-radius: var(--radius);
		padding: 2.5rem;
		max-width: 520px;
		box-shadow: var(--shadow-md);
	}

	.edit-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 1.75rem;

		h1 {
			font-size: 1.4rem;
			font-weight: 700;
		}
	}

	form {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
		margin-bottom: 2.5rem;
	}

	.danger-zone {
		border-top: 1px solid var(--color-border);
		padding-top: 1.75rem;

		h2 {
			font-size: 1rem;
			font-weight: 600;
			color: var(--color-error);
			margin-bottom: 1rem;
		}
	}

	.danger-warning {
		font-size: 0.9rem;
		color: var(--color-text-muted);
		margin-bottom: 1rem;
	}

	.danger-actions {
		display: flex;
		gap: 0.75rem;
		flex-wrap: wrap;
	}
</style>
