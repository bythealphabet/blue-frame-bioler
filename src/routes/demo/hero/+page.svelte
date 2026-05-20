<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';
	import type { SerializedHero } from '$lib/server/models/Hero';

	let { data, form }: PageProps = $props();

	let editingId = $state<string | null>(null);
	let previewIndex = $state(0);

	const heroes = $derived(data.heroes);
	const preview = $derived<SerializedHero | null>(heroes[previewIndex] ?? heroes[0] ?? null);

	function startEdit(hero: SerializedHero) {
		editingId = hero.id;
	}

	function cancelEdit() {
		editingId = null;
	}
</script>

<svelte:head><title>Hero CRUD demo</title></svelte:head>

<section class="page">
	<header>
		<h1>Hero CRUD demo</h1>
		<p>Create, edit and delete Hero sections backed by MongoDB via Mongoose.</p>
	</header>

	{#if preview}
		<article
			class="hero-preview"
			style:background-image={preview.backgroundImage
				? `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url(${preview.backgroundImage})`
				: 'linear-gradient(135deg, #1e3a8a, #6d28d9)'}
		>
			<div class="hero-inner">
				{#if preview.pretext}<p class="hero-pretext">{preview.pretext}</p>{/if}
				<h2 class="hero-title">{preview.title}</h2>
				{#if preview.subtitle}<p class="hero-subtitle">{preview.subtitle}</p>{/if}
				<a class="hero-cta" href={preview.ctaHref}>{preview.ctaLabel}</a>
			</div>
		</article>

		{#if heroes.length > 1}
			<nav class="preview-tabs" aria-label="Preview selector">
				{#each heroes as hero, i (hero.id)}
					<button
						type="button"
						class:active={i === previewIndex}
						onclick={() => (previewIndex = i)}
					>
						{hero.title || '(untitled)'}
					</button>
				{/each}
			</nav>
		{/if}
	{:else}
		<p class="empty">No heroes yet — create one below to see the preview.</p>
	{/if}

	<section class="form-card">
		<h2>Create new Hero</h2>
		<form method="post" action="?/create" use:enhance>
			<div class="grid">
				<label>
					Pretext
					<input name="pretext" placeholder="Introducing" />
				</label>
				<label>
					Title *
					<input name="title" required placeholder="Build faster with Blue Frame" />
				</label>
				<label class="full">
					Subtitle
					<input
						name="subtitle"
						placeholder="The opinionated SvelteKit starter for serious products."
					/>
				</label>
				<label>
					CTA label
					<input name="ctaLabel" value="Get Started" />
				</label>
				<label>
					CTA href
					<input name="ctaHref" value="#" />
				</label>
				<label class="full">
					Background image URL
					<input name="backgroundImage" placeholder="https://images.example.com/hero.jpg" />
				</label>
			</div>
			{#if form?.errors?.title && form.action === 'create'}
				<p class="error">{form.errors.title}</p>
			{/if}
			<button type="submit">Create hero</button>
		</form>
	</section>

	<section class="list-card">
		<h2>Heroes ({heroes.length})</h2>
		{#if heroes.length === 0}
			<p class="empty">Nothing saved yet.</p>
		{:else}
			<ul class="hero-list">
				{#each heroes as hero (hero.id)}
					<li class="hero-row">
						{#if editingId === hero.id}
							<form
								method="post"
								action="?/update"
								use:enhance={() => () => {
									editingId = null;
								}}
							>
								<input type="hidden" name="id" value={hero.id} />
								<div class="grid">
									<label>
										Pretext
										<input name="pretext" value={hero.pretext} />
									</label>
									<label>
										Title *
										<input name="title" value={hero.title} required />
									</label>
									<label class="full">
										Subtitle
										<input name="subtitle" value={hero.subtitle} />
									</label>
									<label>
										CTA label
										<input name="ctaLabel" value={hero.ctaLabel} />
									</label>
									<label>
										CTA href
										<input name="ctaHref" value={hero.ctaHref} />
									</label>
									<label class="full">
										Background image URL
										<input name="backgroundImage" value={hero.backgroundImage} />
									</label>
								</div>
								<div class="row-actions">
									<button type="submit">Save</button>
									<button type="button" onclick={cancelEdit}>Cancel</button>
								</div>
							</form>
						{:else}
							<div class="row-summary">
								<div>
									<strong>{hero.title}</strong>
									{#if hero.pretext}<small>({hero.pretext})</small>{/if}
									{#if hero.subtitle}<p>{hero.subtitle}</p>{/if}
									<code>{hero.ctaLabel} → {hero.ctaHref}</code>
								</div>
								<div class="row-actions">
									<button type="button" onclick={() => startEdit(hero)}>Edit</button>
									<form method="post" action="?/delete" use:enhance>
										<input type="hidden" name="id" value={hero.id} />
										<button type="submit" class="danger">Delete</button>
									</form>
								</div>
							</div>
						{/if}
					</li>
				{/each}
			</ul>
		{/if}
	</section>
</section>

<style>
	.page {
		max-width: 60rem;
		margin: 0 auto;
		padding: 2rem 1.25rem 4rem;
		display: grid;
		gap: 1.5rem;
		font-family:
			system-ui,
			-apple-system,
			Segoe UI,
			Roboto,
			sans-serif;
	}
	header h1 {
		margin: 0 0 0.25rem;
	}
	header p {
		margin: 0;
		color: #475569;
	}

	.hero-preview {
		border-radius: 1rem;
		min-height: 22rem;
		display: grid;
		place-items: center;
		background-size: cover;
		background-position: center;
		color: white;
		text-align: center;
		padding: 3rem 1.5rem;
		box-shadow: 0 12px 30px rgba(15, 23, 42, 0.18);
	}
	.hero-inner {
		max-width: 36rem;
		display: grid;
		gap: 1rem;
	}
	.hero-pretext {
		text-transform: uppercase;
		letter-spacing: 0.18em;
		font-size: 0.8rem;
		opacity: 0.85;
		margin: 0;
	}
	.hero-title {
		font-size: clamp(1.75rem, 4vw, 2.75rem);
		margin: 0;
		line-height: 1.1;
	}
	.hero-subtitle {
		margin: 0;
		font-size: 1.05rem;
		opacity: 0.9;
	}
	.hero-cta {
		justify-self: center;
		background: white;
		color: #0f172a;
		padding: 0.75rem 1.5rem;
		border-radius: 999px;
		text-decoration: none;
		font-weight: 600;
	}

	.preview-tabs {
		display: flex;
		gap: 0.5rem;
		flex-wrap: wrap;
	}
	.preview-tabs button {
		border: 1px solid #cbd5e1;
		background: white;
		border-radius: 999px;
		padding: 0.25rem 0.75rem;
		cursor: pointer;
	}
	.preview-tabs button.active {
		background: #0f172a;
		color: white;
		border-color: #0f172a;
	}

	.form-card,
	.list-card {
		background: #f8fafc;
		border: 1px solid #e2e8f0;
		border-radius: 0.75rem;
		padding: 1.25rem;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 0.75rem;
	}
	.grid label {
		display: grid;
		gap: 0.25rem;
		font-size: 0.85rem;
		color: #334155;
	}
	.grid .full {
		grid-column: 1 / -1;
	}
	input {
		font: inherit;
		padding: 0.5rem 0.65rem;
		border: 1px solid #cbd5e1;
		border-radius: 0.4rem;
		background: white;
	}

	button {
		font: inherit;
		padding: 0.5rem 0.9rem;
		border-radius: 0.4rem;
		border: 1px solid #0f172a;
		background: #0f172a;
		color: white;
		cursor: pointer;
	}
	button.danger {
		background: #dc2626;
		border-color: #dc2626;
	}
	.row-actions {
		display: flex;
		gap: 0.5rem;
		align-items: flex-start;
	}
	.row-actions form {
		display: inline;
	}

	.hero-list {
		list-style: none;
		padding: 0;
		margin: 0;
		display: grid;
		gap: 0.75rem;
	}
	.hero-row {
		background: white;
		border: 1px solid #e2e8f0;
		border-radius: 0.5rem;
		padding: 0.9rem 1rem;
	}
	.row-summary {
		display: flex;
		gap: 1rem;
		justify-content: space-between;
		align-items: flex-start;
	}
	.row-summary p {
		margin: 0.25rem 0;
		color: #475569;
		font-size: 0.95rem;
	}
	.row-summary code {
		font-size: 0.8rem;
		color: #475569;
	}
	.empty {
		color: #64748b;
		margin: 0;
	}
	.error {
		color: #dc2626;
		margin: 0.5rem 0 0;
	}
</style>
