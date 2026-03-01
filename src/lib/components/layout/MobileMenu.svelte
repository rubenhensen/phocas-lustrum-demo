<script lang="ts">
	interface Props {
		open: boolean;
		links: { label: string; href: string }[];
	}

	let { open = $bindable(), links }: Props = $props();

	function handleClick() {
		open = false;
	}
</script>

{#if open}
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<div class="overlay" onclick={handleClick} onkeydown={handleClick}></div>
{/if}

<div class="mobile-menu" class:open>
	<nav class="mobile-nav">
		{#each links as link}
			<a href={link.href} class="mobile-link" onclick={handleClick}>{link.label}</a>
		{/each}
		<a href="#tickets" class="mobile-cta" onclick={handleClick}>Tickets Kopen</a>
	</nav>
</div>

<style>
	.overlay {
		position: fixed;
		inset: 0;
		background: rgba(0, 0, 0, 0.3);
		z-index: 98;
		backdrop-filter: blur(4px);
	}

	.mobile-menu {
		position: fixed;
		top: 0;
		right: 0;
		bottom: 0;
		width: min(320px, 85vw);
		background: var(--cream);
		z-index: 99;
		transform: translateX(100%);
		transition: transform 0.4s var(--ease-out);
		padding: calc(var(--nav-height) + var(--space-xl)) var(--space-xl) var(--space-xl);
	}

	.mobile-menu.open {
		transform: translateX(0);
	}

	.mobile-nav {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
	}

	.mobile-link {
		font-family: var(--font-heading);
		font-size: 1.25rem;
		font-weight: 500;
		padding: var(--space-sm) 0;
		border-bottom: 1px solid var(--sand);
		transition: color 0.2s;
	}

	.mobile-link:hover {
		color: var(--canal-blue);
	}

	.mobile-cta {
		margin-top: var(--space-lg);
		display: block;
		text-align: center;
		font-family: var(--font-heading);
		font-weight: 600;
		background: var(--gold);
		color: var(--charcoal);
		padding: var(--space-md) var(--space-xl);
		border-radius: var(--radius-xl);
		font-size: 1.1rem;
	}
</style>
