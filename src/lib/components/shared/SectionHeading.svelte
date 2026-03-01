<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		subtitle?: string;
		align?: 'left' | 'center';
		children: Snippet;
	}

	let { subtitle, align = 'center', children }: Props = $props();
</script>

<div class="section-heading" class:left={align === 'left'}>
	{#if subtitle}
		<span class="subtitle">{subtitle}</span>
	{/if}
	<h2 class="heading">
		{@render children()}
	</h2>
</div>

<style>
	.section-heading {
		margin-bottom: var(--space-3xl);
		text-align: center;
	}

	.section-heading.left {
		text-align: left;
	}

	.subtitle {
		font-family: var(--font-handwritten);
		font-size: 1.25rem;
		color: var(--amber);
		display: block;
		margin-bottom: var(--space-sm);
	}

	.heading {
		font-family: var(--font-heading);
		font-weight: 700;
		font-size: clamp(2rem, 5vw, 3rem);
		color: var(--charcoal);
		line-height: 1.15;
	}
</style>
