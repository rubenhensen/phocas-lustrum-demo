<script lang="ts">
	import WaterCanvas from './WaterCanvas.svelte';
	import WaveDivider from '$lib/components/shared/WaveDivider.svelte';
	import { onMount } from 'svelte';

	let titleVisible = $state(false);

	onMount(() => {
		// Slight delay so canvas initializes first
		setTimeout(() => {
			titleVisible = true;
		}, 200);
	});
</script>

<section class="hero" id="hero">
	<div class="hero-bg"></div>
	<WaterCanvas />

	<div class="hero-content" class:visible={titleVisible}>
		<div class="hero-numeral">XVI</div>
		<h1 class="hero-title">
			<span class="hero-title-line">Lustrum</span>
			<span class="hero-title-line">Phocas</span>
		</h1>
		<p class="hero-tagline">Een week van goud · 16 - 22 juni 2026</p>
		<div class="hero-actions">
			<a href="#tickets" class="hero-cta">Tickets</a>
			<a href="#timeline" class="hero-secondary">Bekijk het programma</a>
		</div>
	</div>

	<div class="scroll-indicator" class:visible={titleVisible}>
		<span class="scroll-text">Scroll</span>
		<div class="scroll-line"></div>
	</div>

	<WaveDivider color="var(--cream)" />
</section>

<style>
	.hero {
		position: relative;
		min-height: 100vh;
		min-height: 100dvh;
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
		cursor: crosshair;
	}

	.hero-bg {
		position: absolute;
		inset: 0;
		background: radial-gradient(
			ellipse 120% 100% at 50% 40%,
			#1e1810 0%,
			#15110d 40%,
			#0d0a08 100%
		);
	}

	.hero-content {
		position: relative;
		z-index: 2;
		text-align: center;
		padding: var(--space-xl);
		pointer-events: none;
	}

	.hero-content > * {
		opacity: 0;
		transform: translateY(40px) scale(0.95);
		transition: opacity 1s var(--ease-out), transform 1s var(--ease-out);
	}

	.hero-content.visible > * {
		opacity: 1;
		transform: translateY(0) scale(1);
	}

	.hero-content.visible > :nth-child(1) { transition-delay: 0.3s; }
	.hero-content.visible > :nth-child(2) { transition-delay: 0.7s; }
	.hero-content.visible > :nth-child(3) { transition-delay: 1.1s; }
	.hero-content.visible > :nth-child(4) { transition-delay: 1.5s; }

	.hero-numeral {
		font-family: var(--font-display);
		font-weight: 900;
		font-size: clamp(6rem, 18vw, 14rem);
		background: linear-gradient(
			135deg,
			var(--gold) 0%,
			#ffe08a 25%,
			var(--amber) 50%,
			var(--sunset) 75%,
			var(--gold) 100%
		);
		background-size: 200% 200%;
		animation: shimmerGold 6s ease-in-out infinite;
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
		line-height: 1;
		letter-spacing: 0.05em;
		filter: drop-shadow(0 0 60px rgba(245, 197, 66, 0.25))
		        drop-shadow(0 0 120px rgba(242, 161, 84, 0.1));
	}

	@keyframes shimmerGold {
		0%, 100% { background-position: 0% 50%; }
		50% { background-position: 100% 50%; }
	}

	.hero-title {
		font-family: var(--font-display);
		font-weight: 700;
		font-size: clamp(1.5rem, 4vw, 2.5rem);
		color: rgba(255, 248, 237, 0.85);
		letter-spacing: 0.25em;
		text-transform: uppercase;
		margin-top: var(--space-lg);
		text-shadow: 0 0 40px rgba(245, 197, 66, 0.15);
	}

	.hero-title-line {
		display: block;
	}

	.hero-tagline {
		font-family: var(--font-handwritten);
		font-size: clamp(1.1rem, 2.5vw, 1.5rem);
		color: var(--gold);
		margin-top: var(--space-xl);
		opacity: 0.85;
	}

	.hero-actions {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: var(--space-lg);
		margin-top: var(--space-2xl);
		flex-wrap: wrap;
		pointer-events: all;
	}

	.hero-cta {
		font-family: var(--font-heading);
		font-weight: 600;
		font-size: 1rem;
		background: var(--gold);
		color: var(--charcoal);
		padding: var(--space-md) var(--space-2xl);
		border-radius: var(--radius-xl);
		transition: transform 0.2s var(--ease-out), box-shadow 0.2s var(--ease-out);
		cursor: pointer;
	}

	.hero-cta:hover {
		transform: scale(1.05);
		box-shadow: 0 4px 40px rgba(245, 197, 66, 0.5),
		            0 0 80px rgba(245, 197, 66, 0.15);
	}

	.hero-secondary {
		font-family: var(--font-heading);
		font-weight: 500;
		font-size: 0.95rem;
		color: rgba(255, 248, 237, 0.6);
		border-bottom: 1px solid rgba(255, 248, 237, 0.2);
		padding-bottom: 2px;
		transition: color 0.2s, border-color 0.2s;
		cursor: pointer;
	}

	.hero-secondary:hover {
		color: var(--gold);
		border-color: var(--gold);
	}

	.scroll-indicator {
		visibility: hidden;
		position: absolute;
		bottom: 120px;
		left: 50%;
		transform: translateX(-50%);
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-sm);
		opacity: 0;
		transition: opacity 1.5s var(--ease-out);
		transition-delay: 2.5s;
		z-index: 2;
	}

	.scroll-indicator.visible {
		opacity: 0.4;
	}

	.scroll-text {
		font-family: var(--font-handwritten);
		font-size: 0.9rem;
		color: var(--sand);
		letter-spacing: 0.1em;
	}

	.scroll-line {
		width: 1px;
		height: 40px;
		background: linear-gradient(to bottom, var(--gold), transparent);
		animation: scrollPulse 2s ease-in-out infinite;
	}

	@keyframes scrollPulse {
		0%, 100% { opacity: 0.3; transform: scaleY(0.6); }
		50% { opacity: 1; transform: scaleY(1); }
	}

	@media (max-width: 768px) {
		.scroll-indicator {
			bottom: 140px;
		}

		.hero-numeral {
			filter: drop-shadow(0 0 40px rgba(245, 197, 66, 0.2));
		}
	}
</style>
