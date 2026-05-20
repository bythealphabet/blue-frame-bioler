<script lang="ts">
	import { page } from '$app/state';
	import type { LayoutData } from './$types';

	let { children, data }: { children: import('svelte').Snippet; data: LayoutData } = $props();

	const user = $derived(data.user);
	const currentPath = $derived(page.url.pathname);

	const sections = [
		{ label: 'Dashboard', href: '/admin', icon: '⊞' },
		{ label: 'Navigation', href: '/admin/navigations', icon: '☰' },
		{ label: 'Blog Posts', href: '/admin/blog', icon: '✎', soon: true }
	];
</script>

<div class="admin-shell">
	<aside class="sidebar">
		<div class="sidebar-top">
			<div class="sidebar-brand">
				<span class="sidebar-logo">BF</span>
				<span class="sidebar-title">Admin</span>
			</div>
			<nav class="sidebar-nav">
				{#each sections as section (section.href)}
					{#if section.soon}
						<span class="sidebar-link sidebar-link-soon">
							<span class="sidebar-icon">{section.icon}</span>
							{section.label}
							<span class="sidebar-badge">soon</span>
						</span>
					{:else}
						<a
							href={section.href}
							class="sidebar-link"
							class:sidebar-link-active={currentPath === section.href ||
								(section.href !== '/admin' && currentPath.startsWith(section.href))}
						>
							<span class="sidebar-icon">{section.icon}</span>
							{section.label}
						</a>
					{/if}
				{/each}
			</nav>
		</div>

		<div class="sidebar-bottom">
			<p class="sidebar-user">{user?.email}</p>
			<form method="POST" action="/signout">
				<button type="submit" class="sidebar-signout">Sign Out</button>
			</form>
		</div>
	</aside>

	<div class="admin-content">
		{@render children()}
	</div>
</div>

<style lang="scss">
	.admin-shell {
		display: flex;
		min-height: 100vh;
		background: #f8fafc;
	}

	.sidebar {
		width: 240px;
		flex-shrink: 0;
		background: #0f172a;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		position: sticky;
		top: 0;
		height: 100vh;
		overflow-y: auto;
	}

	.sidebar-top {
		padding: 1.5rem 0 1rem;
	}

	.sidebar-brand {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 0 1.25rem 1.5rem;
		border-bottom: 1px solid #1e293b;
		margin-bottom: 1rem;
	}

	.sidebar-logo {
		width: 32px;
		height: 32px;
		background: var(--color-primary);
		border-radius: 6px;
		display: flex;
		align-items: center;
		justify-content: center;
		color: white;
		font-weight: 700;
		font-size: 0.8rem;
		flex-shrink: 0;
	}

	.sidebar-title {
		color: #f1f5f9;
		font-weight: 600;
		font-size: 1rem;
	}

	.sidebar-nav {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		padding: 0 0.75rem;
	}

	.sidebar-link {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 0.6rem 0.75rem;
		border-radius: 6px;
		color: #94a3b8;
		font-size: 0.875rem;
		font-weight: 500;
		text-decoration: none;
		transition:
			background 0.15s,
			color 0.15s;
		cursor: pointer;

		&:hover {
			background: #1e293b;
			color: #f1f5f9;
			text-decoration: none;
		}
	}

	.sidebar-link-active {
		background: #1e293b;
		color: #f1f5f9;
	}

	.sidebar-link-soon {
		opacity: 0.45;
		cursor: default;
		pointer-events: none;
	}

	.sidebar-icon {
		font-size: 1rem;
		width: 1.2rem;
		text-align: center;
	}

	.sidebar-badge {
		margin-left: auto;
		font-size: 0.65rem;
		background: #1e293b;
		color: #64748b;
		padding: 0.1rem 0.4rem;
		border-radius: 999px;
		border: 1px solid #334155;
	}

	.sidebar-bottom {
		padding: 1rem 1.25rem;
		border-top: 1px solid #1e293b;
	}

	.sidebar-user {
		font-size: 0.8rem;
		color: #64748b;
		margin-bottom: 0.75rem;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.sidebar-signout {
		width: 100%;
		background: transparent;
		border: 1px solid #334155;
		color: #94a3b8;
		padding: 0.4rem 0.75rem;
		border-radius: 6px;
		font-size: 0.8rem;
		cursor: pointer;
		text-align: left;
		transition:
			border-color 0.15s,
			color 0.15s;

		&:hover {
			border-color: #64748b;
			color: #f1f5f9;
		}
	}

	.admin-content {
		flex: 1;
		overflow: auto;
	}
</style>
