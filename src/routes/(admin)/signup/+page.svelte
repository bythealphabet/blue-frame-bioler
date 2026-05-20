<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData } from '../../../../.svelte-kit/types/src/routes';

	let { form }: { form: ActionData } = $props();
</script>

<main class="auth-page">
	<div class="auth-card">
		<h1>Create Account</h1>

		{#if form?.message}
			<p class="alert alert--error">{form.message}</p>
		{/if}

		<form method="POST" use:enhance>
			<div class="form-field">
				<label for="name">Name</label>
				<input id="name" name="name" type="text" required autocomplete="name" />
			</div>
			<div class="form-field">
				<label for="email">Email</label>
				<input id="email" name="email" type="email" required autocomplete="email" />
			</div>
			<div class="form-field">
				<label for="password">Password</label>
				<input
					id="password"
					name="password"
					type="password"
					required
					autocomplete="new-password"
					minlength="8"
				/>
			</div>
			<button type="submit" class="btn btn--primary submit-btn">Create Account</button>
		</form>

		<p class="auth-footer">Already have an account? <a href="/signin">Sign In</a></p>
	</div>
</main>

<style lang="scss">
	.auth-page {
		min-height: calc(100vh - 60px);
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 2rem 1.5rem;
		background: var(--color-bg-alt);
	}

	.auth-card {
		background: var(--color-bg);
		border: 1px solid var(--color-border);
		border-radius: var(--radius);
		padding: 2.5rem;
		width: 100%;
		max-width: 420px;
		box-shadow: var(--shadow-md);

		h1 {
			font-size: 1.5rem;
			font-weight: 700;
			margin-bottom: 1.5rem;
		}
	}

	form {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	.submit-btn {
		width: 100%;
		margin-top: 0.5rem;
	}

	.auth-footer {
		margin-top: 1.5rem;
		text-align: center;
		font-size: 0.9rem;
		color: var(--color-text-muted);
	}
</style>
