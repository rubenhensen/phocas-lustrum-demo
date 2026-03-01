<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		href?: string;
		variant?: 'primary' | 'secondary' | 'outline';
		size?: 'sm' | 'md' | 'lg';
		children: Snippet;
	}

	let { href, variant = 'primary', size = 'md', children }: Props = $props();
</script>

{#if href}
	<a {href} class="btn {variant} {size}">
		{@render children()}
	</a>
{:else}
	<button class="btn {variant} {size}">
		{@render children()}
	</button>
{/if}

<style>
	.btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: var(--space-sm);
		font-family: var(--font-heading);
		font-weight: 600;
		border-radius: var(--radius-xl);
		transition: transform 0.2s var(--ease-out), box-shadow 0.2s var(--ease-out);
		cursor: pointer;
		text-decoration: none;
	}

	.btn:hover {
		transform: scale(1.05);
	}

	.btn:active {
		transform: scale(0.98);
	}

	/* Variants */
	.primary {
		background: var(--gold);
		color: var(--charcoal);
	}

	.primary:hover {
		box-shadow: 0 4px 24px rgba(245, 197, 66, 0.4);
	}

	.secondary {
		background: var(--canal-blue);
		color: white;
	}

	.secondary:hover {
		box-shadow: 0 4px 24px rgba(46, 107, 138, 0.3);
	}

	.outline {
		background: transparent;
		color: var(--charcoal);
		box-shadow: inset 0 0 0 2px var(--sand);
	}

	.outline:hover {
		box-shadow: inset 0 0 0 2px var(--gold);
	}

	/* Sizes */
	.sm {
		font-size: 0.85rem;
		padding: var(--space-sm) var(--space-lg);
	}

	.md {
		font-size: 0.95rem;
		padding: var(--space-md) var(--space-xl);
	}

	.lg {
		font-size: 1.1rem;
		padding: var(--space-lg) var(--space-2xl);
	}
</style>
