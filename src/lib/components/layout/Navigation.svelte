<script lang="ts">
	import { getScrollState } from '$lib/stores/scroll.svelte';
	import MobileMenu from './MobileMenu.svelte';

	const scroll = getScrollState();
	let mobileMenuOpen = $state(false);

	const navLinks = [
		{ label: 'Over', href: '#about' },
		{ label: 'Programma', href: '#timeline' },
		{ label: 'Galerij', href: '#gallery' },
		{ label: 'Tickets', href: '#tickets' },
		{ label: 'Sponsors', href: '#sponsors' },
		{ label: 'Contact', href: '#contact' }
	];

	const scrolled = $derived(scroll.scrollY > 50);
</script>

<nav class="nav" class:scrolled>
	<div class="nav-inner">
		<a href="/" class="logo">
			<span class="logo-text">PHOCAS</span>
			<span class="logo-numeral">XVI</span>
		</a>

		<div class="nav-links">
			{#each navLinks as link}
				<a href={link.href} class="nav-link">{link.label}</a>
			{/each}
			<a href="#tickets" class="nav-cta">Tickets</a>
		</div>

		<button
			class="hamburger"
			class:active={mobileMenuOpen}
			onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
			aria-label="Menu"
			aria-expanded={mobileMenuOpen}
		>
			<span></span>
			<span></span>
			<span></span>
		</button>
	</div>
</nav>

<MobileMenu bind:open={mobileMenuOpen} links={navLinks} />

<style>
	.nav {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 100;
		padding: 0 var(--space-xl);
		height: var(--nav-height);
		display: flex;
		align-items: center;
		transition: background 0.4s var(--ease-out), box-shadow 0.4s var(--ease-out);
	}

	.nav.scrolled {
		background: rgba(255, 248, 237, 0.85);
		backdrop-filter: blur(20px);
		-webkit-backdrop-filter: blur(20px);
		box-shadow: 0 1px 0 rgba(45, 42, 38, 0.06);
	}

	.nav-inner {
		max-width: var(--max-width);
		margin: 0 auto;
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.logo {
		display: flex;
		align-items: baseline;
		gap: var(--space-xs);
		font-family: var(--font-display);
		font-weight: 900;
		font-size: 1.25rem;
		letter-spacing: 0.05em;
		color: var(--charcoal);
		transition: color 0.3s;
	}

	.logo-numeral {
		font-size: 0.75em;
		color: var(--gold);
	}

	.nav-links {
		display: flex;
		align-items: center;
		gap: var(--space-lg);
	}

	.nav-link {
		font-family: var(--font-heading);
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--charcoal);
		transition: color 0.2s;
		position: relative;
	}

	.nav-link::after {
		content: '';
		position: absolute;
		bottom: -4px;
		left: 0;
		width: 0;
		height: 2px;
		background: var(--gold);
		transition: width 0.3s var(--ease-out);
	}

	.nav-link:hover::after {
		width: 100%;
	}

	.nav-cta {
		font-family: var(--font-heading);
		font-size: 0.875rem;
		font-weight: 600;
		background: var(--gold);
		color: var(--charcoal);
		padding: var(--space-sm) var(--space-lg);
		border-radius: var(--radius-xl);
		transition: transform 0.2s var(--ease-out), box-shadow 0.2s var(--ease-out);
	}

	.nav-cta:hover {
		transform: scale(1.05);
		box-shadow: 0 4px 20px rgba(245, 197, 66, 0.4);
	}

	.hamburger {
		display: none;
		flex-direction: column;
		gap: 5px;
		padding: 8px;
	}

	.hamburger span {
		width: 24px;
		height: 2px;
		background: var(--charcoal);
		border-radius: 2px;
		transition: transform 0.3s var(--ease-out), opacity 0.3s;
	}

	.hamburger.active span:nth-child(1) {
		transform: rotate(45deg) translate(5px, 5px);
	}
	.hamburger.active span:nth-child(2) {
		opacity: 0;
	}
	.hamburger.active span:nth-child(3) {
		transform: rotate(-45deg) translate(5px, -5px);
	}

	@media (max-width: 768px) {
		.nav-links {
			display: none;
		}
		.hamburger {
			display: flex;
		}
	}
</style>
