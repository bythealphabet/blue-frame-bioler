<script lang="ts">
	import { untrack } from 'svelte';
	import { enhance } from '$app/forms';
	import type { NavItem, SerializedNavigation } from '$lib/server/models/Navigation';
	import type { ActionData } from './$types';

	let {
		nav,
		form
	}: { nav: SerializedNavigation; form: ActionData } = $props();

	let editName = $state(untrack(() => nav.name));
	let editItems = $state<NavItem[]>(untrack(() => nav.items.map((i) => ({ ...i }))));
	const itemsJson = $derived(JSON.stringify(editItems));

	function addItem() {
		editItems = [...editItems, { label: '', href: '' }];
	}

	function removeItem(index: number) {
		editItems = editItems.filter((_, i) => i !== index);
	}

	function updateItemLabel(index: number, value: string) {
		editItems = editItems.map((item, i) => (i === index ? { ...item, label: value } : item));
	}

	function updateItemHref(index: number, value: string) {
		editItems = editItems.map((item, i) => (i === index ? { ...item, href: value } : item));
	}
</script>

<div class="editor-header">
	<h2>{nav.name}</h2>
	<div class="editor-actions">
		{#if nav.isPublished}
			<form method="POST" action="?/unpublish" use:enhance>
				<input type="hidden" name="id" value={nav.id} />
				<button type="submit" class="btn btn--outline">Unpublish</button>
			</form>
		{:else}
			<form method="POST" action="?/publish" use:enhance>
				<input type="hidden" name="id" value={nav.id} />
				<button type="submit" class="btn btn--primary">Publish</button>
			</form>
		{/if}
		{#if !nav.isPublished}
			<form
				method="POST"
				action="?/delete"
				use:enhance
				onsubmit={(e) => {
					if (!confirm('Delete this navigation?')) e.preventDefault();
				}}
			>
				<input type="hidden" name="id" value={nav.id} />
				<button type="submit" class="btn btn--danger">Delete</button>
			</form>
		{/if}
	</div>
</div>

{#if form?.error}
	<p class="alert alert--error">{form.error}</p>
{/if}

<form method="POST" action="?/update" use:enhance class="editor-form">
	<input type="hidden" name="id" value={nav.id} />
	<input type="hidden" name="items" value={itemsJson} />

	<div class="form-field">
		<label for="edit-name">Navigation Name</label>
		<input id="edit-name" name="name" type="text" required bind:value={editName} />
	</div>

	<div class="items-section">
		<div class="items-header">
			<h3>Items</h3>
			<button type="button" class="btn btn--outline btn-sm" onclick={addItem}>+ Add Item</button>
		</div>

		{#if editItems.length === 0}
			<p class="items-empty">No items yet. Add one above.</p>
		{:else}
			<ul class="items-list" role="list">
				{#each editItems as item, i (i)}
					<li class="item-row">
						<input
							type="text"
							placeholder="Label"
							value={item.label}
							oninput={(e) => updateItemLabel(i, e.currentTarget.value)}
							class="item-input"
						/>
						<input
							type="text"
							placeholder="/url"
							value={item.href}
							oninput={(e) => updateItemHref(i, e.currentTarget.value)}
							class="item-input"
						/>
						<button
							type="button"
							class="item-remove"
							onclick={() => removeItem(i)}
							aria-label="Remove item"
						>✕</button>
					</li>
				{/each}
			</ul>
		{/if}
	</div>

	<button type="submit" class="btn btn--outline save-btn">Save</button>
</form>

<style lang="scss">
	.editor-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 1.75rem;

		h2 {
			font-size: 1.25rem;
			font-weight: 700;
			color: var(--color-text);
		}
	}

	.editor-actions {
		display: flex;
		gap: 0.5rem;
	}

	.editor-form {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
		max-width: 640px;
	}

	.items-section {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.items-header {
		display: flex;
		align-items: center;
		justify-content: space-between;

		h3 {
			font-size: 0.9rem;
			font-weight: 600;
			color: var(--color-text);
		}
	}

	.items-empty {
		font-size: 0.875rem;
		color: var(--color-text-muted);
		padding: 1rem;
		background: var(--color-bg-alt);
		border-radius: var(--radius);
		text-align: center;
	}

	.items-list {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		list-style: none;
		padding: 0;
		margin: 0;
	}

	.item-row {
		display: flex;
		gap: 0.5rem;
		align-items: center;
	}

	.item-input {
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

	.item-remove {
		background: none;
		border: 1px solid var(--color-border);
		color: var(--color-text-muted);
		width: 32px;
		height: 32px;
		border-radius: var(--radius);
		cursor: pointer;
		font-size: 0.75rem;
		flex-shrink: 0;
		display: flex;
		align-items: center;
		justify-content: center;

		&:hover {
			border-color: var(--color-error);
			color: var(--color-error);
		}
	}

	.save-btn {
		align-self: flex-start;
	}

	.btn-sm {
		padding: 0.35rem 0.75rem;
		font-size: 0.8rem;
	}
</style>
