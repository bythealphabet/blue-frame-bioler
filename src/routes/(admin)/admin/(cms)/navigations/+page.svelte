<script lang="ts">
	import { page } from '$app/state';
	import type { PageData, ActionData } from './$types';
	import type { SerializedNavigation } from '$lib/server/models/Navigation';
	import { enhance } from '$app/forms';
	import NavEditorForm from './NavEditorForm.svelte';

	let { data, form }: { data: PageData; form: ActionData } = $props();

	let selectedId = $state<string | null>(page.url.searchParams.get('selected'));
	const selected = $derived<SerializedNavigation | null>(
		data.navigations.find((n: SerializedNavigation) => n.id === selectedId) ?? null
	);

	function selectNav(nav: SerializedNavigation) {
		selectedId = nav.id;
	}
</script>

<div class="nav-manager">
	<aside class="nav-list">
		<div class="nav-list-header">
			<h2>Navigations</h2>
			<form method="POST" action="?/create" use:enhance>
				<input
					type="text"
					name="name"
					placeholder="New navigation name"
					required
					class="create-input"
				/>
				<button type="submit" class="btn btn--primary create-btn">+ New</button>
			</form>
		</div>

		{#if data.navigations.length === 0}
			<p class="nav-empty">No navigations yet. Create one above.</p>
		{:else}
			<ul class="nav-items" role="list">
				{#each data.navigations as nav (nav.id)}
					<li>
						<button
							type="button"
							class="nav-item"
							class:nav-item-selected={selectedId === nav.id}
							onclick={() => selectNav(nav)}
						>
							<span class="nav-item-name">{nav.name}</span>
							<span class="nav-item-badge" class:nav-item-badge-published={nav.isPublished}>
								{nav.isPublished ? 'Published' : 'Draft'}
							</span>
						</button>
					</li>
				{/each}
			</ul>
		{/if}
	</aside>

	<div class="nav-editor">
		{#if selected}
			{#key selectedId}
				<NavEditorForm nav={selected} {form} />
			{/key}
		{:else}
			<div class="editor-placeholder">
				<p>Select a navigation from the list to edit it.</p>
			</div>
		{/if}
	</div>
</div>

<style lang="scss">
	.nav-manager {
		display: flex;
		height: 100vh;
		overflow: hidden;
	}

	.nav-list {
		width: 280px;
		flex-shrink: 0;
		background: white;
		border-right: 1px solid var(--color-border);
		display: flex;
		flex-direction: column;
		overflow-y: auto;
	}

	.nav-list-header {
		padding: 1.5rem;
		border-bottom: 1px solid var(--color-border);

		h2 {
			font-size: 1rem;
			font-weight: 600;
			margin-bottom: 1rem;
			color: var(--color-text);
		}

		form {
			display: flex;
			gap: 0.5rem;
		}
	}

	.create-input {
		flex: 1;
		padding: 0.5rem 0.75rem;
		border: 1px solid var(--color-border);
		border-radius: var(--radius);
		font-size: 0.875rem;

		&:focus {
			outline: none;
			border-color: var(--color-primary);
			box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
		}
	}

	.create-btn {
		flex-shrink: 0;
		padding: 0.5rem 0.75rem;
		font-size: 0.8rem;
	}

	.nav-empty {
		padding: 1.5rem;
		font-size: 0.875rem;
		color: var(--color-text-muted);
		text-align: center;
	}

	.nav-items {
		list-style: none;
		padding: 0.5rem;
		margin: 0;
	}

	.nav-item {
		display: flex;
		align-items: center;
		justify-content: space-between;
		width: 100%;
		padding: 0.75rem 1rem;
		border-radius: var(--radius);
		background: none;
		border: none;
		text-align: left;
		cursor: pointer;
		transition: background 0.1s;

		&:hover {
			background: var(--color-bg-alt);
		}
	}

	.nav-item-selected {
		background: #eff6ff;

		&:hover {
			background: #dbeafe;
		}
	}

	.nav-item-name {
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--color-text);
	}

	.nav-item-badge {
		font-size: 0.7rem;
		padding: 0.15rem 0.5rem;
		border-radius: 999px;
		background: var(--color-bg-alt);
		color: var(--color-text-muted);
		border: 1px solid var(--color-border);
		font-weight: 500;
	}

	.nav-item-badge-published {
		background: #dcfce7;
		color: #166534;
		border-color: #bbf7d0;
	}

	.nav-editor {
		flex: 1;
		overflow-y: auto;
		padding: 2rem;
	}

	.editor-placeholder {
		display: flex;
		align-items: center;
		justify-content: center;
		height: 100%;
		color: var(--color-text-muted);
		font-size: 0.9rem;
	}
</style>
