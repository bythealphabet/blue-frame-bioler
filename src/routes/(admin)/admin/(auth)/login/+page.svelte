<script lang="ts">
	import { page } from '$app/state';
</script>

<div class="login-page">
	<div class="login-card">
		<div class="login-brand">
			<span class="login-logo">BF</span>
			<p>Admin</p>
		</div>

		<h1>Sign In</h1>

		{#if (page.form as any)?.message}
			<p class="alert alert--error">{(page.form as any).message}</p>
		{/if}

		<form method="POST">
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
					autocomplete="current-password"
				/>
			</div>
			<button type="submit" class="btn btn--primary login-submit">Sign In</button>
		</form>
	</div>
</div>

<style lang="scss">
	.login-page {
		min-height: 100vh;
		display: flex;
		align-items: center;
		justify-content: center;
		background: #0f172a;
		padding: 2rem;
	}

	.login-card {
		background: #1e293b;
		border: 1px solid #334155;
		border-radius: var(--radius);
		padding: 2.5rem;
		width: 100%;
		max-width: 400px;

		h1 {
			font-size: 1.5rem;
			font-weight: 700;
			color: #f1f5f9;
			margin-bottom: 1.5rem;
		}
	}

	.login-brand {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		margin-bottom: 2rem;

		p {
			color: #94a3b8;
			font-size: 0.9rem;
			font-weight: 500;
		}
	}

	.login-logo {
		width: 36px;
		height: 36px;
		background: var(--color-primary);
		border-radius: 6px;
		display: flex;
		align-items: center;
		justify-content: center;
		color: white;
		font-weight: 700;
		font-size: 0.85rem;
	}

	form {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	.login-submit {
		width: 100%;
		margin-top: 0.5rem;
	}
</style>
