<script lang="ts">
	import { onMount } from 'svelte';
	import { events } from '$lib/data/events';
	import SectionHeading from '$lib/components/shared/SectionHeading.svelte';
	import ScrollReveal from '$lib/components/shared/ScrollReveal.svelte';
	import WaveDivider from '$lib/components/shared/WaveDivider.svelte';
	import { getScrollState } from '$lib/stores/scroll.svelte';

	const scroll = getScrollState();
	let trackContainer: HTMLDivElement;
	let trackInner: HTMLDivElement;

	onMount(async () => {
		if (scroll.isMobile) return;

		const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (prefersReduced) return;

		const gsapModule = await import('gsap');
		const scrollTriggerModule = await import('gsap/ScrollTrigger');
		const gsap = gsapModule.default;
		gsap.registerPlugin(scrollTriggerModule.ScrollTrigger);

		// Wait a tick for layout to settle
		await new Promise(r => requestAnimationFrame(r));

		const totalScroll = trackInner.scrollWidth - window.innerWidth;

		const st = gsap.to(trackInner, {
			x: -totalScroll,
			ease: 'none',
			scrollTrigger: {
				trigger: trackContainer,
				pin: true,
				scrub: 1,
				// Pin when top of track hits the nav bottom, not viewport top
				start: 'top top',
				end: () => `+=${totalScroll}`,
				invalidateOnRefresh: true,
				// Prevent GSAP from adding overflow hidden on the pin-spacer
				pinSpacing: true
			}
		});

		return () => {
			st.scrollTrigger?.kill();
			st.kill();
		};
	});
</script>

<section class="section timeline" id="timeline">
	<WaveDivider flip color="var(--linen)" />

	<ScrollReveal>
		<SectionHeading subtitle="16 - 22 juni 2026">Het Programma</SectionHeading>
	</ScrollReveal>

	<!-- Desktop: horizontal scroll -->
	<div class="timeline-track" bind:this={trackContainer} class:mobile={scroll.isMobile}>
		<div class="timeline-track-inner" bind:this={trackInner}>
			<div class="timeline-river">
				<svg class="river-line" viewBox="0 0 2800 200" preserveAspectRatio="none">
					<path
						d="M0,100 C200,50 400,150 600,100 C800,50 1000,150 1200,100 C1400,50 1600,150 1800,100 C2000,50 2200,150 2400,100 C2600,50 2800,100 2800,100"
						fill="none"
						stroke="var(--sand)"
						stroke-width="3"
					/>
				</svg>
			</div>

			{#each events as event, i}
				<div class="timeline-event" class:above={i % 2 === 0} class:below={i % 2 !== 0}>
					<div class="event-marker">
						<div class="marker-dot" style="background: {event.tagColor}"></div>
					</div>
					<div class="event-card">
						<span class="event-tag" style="background: {event.tagColor}">{event.tag}</span>
						<span class="event-date">{event.date}</span>
						<h3 class="event-title">{event.title}</h3>
						<p class="event-desc">{event.description}</p>
					</div>
				</div>
			{/each}
		</div>
	</div>

	<!-- Mobile: vertical timeline -->
	{#if scroll.isMobile}
		<div class="timeline-vertical">
			<div class="timeline-line"></div>
			{#each events as event, i}
				<ScrollReveal delay={i * 80}>
					<div class="v-event">
						<div class="v-marker" style="background: {event.tagColor}"></div>
						<div class="v-card">
							<span class="event-tag" style="background: {event.tagColor}">{event.tag}</span>
							<span class="event-date">{event.date}</span>
							<h3 class="event-title">{event.title}</h3>
							<p class="event-desc">{event.description}</p>
						</div>
					</div>
				</ScrollReveal>
			{/each}
		</div>
	{/if}

	<WaveDivider color="var(--cream)" />
</section>

<style>
	.timeline {
		background: var(--linen);
		padding-bottom: calc(var(--space-5xl) + 60px);
		/* overflow must be visible for GSAP pin to work */
	}

	/* Desktop horizontal track */
	.timeline-track {
		position: relative;
		/* Full viewport height so pinning centers properly */
		height: 100vh;
		overflow: hidden;
	}

	.timeline-track.mobile {
		display: none;
	}

	.timeline-track-inner {
		display: flex;
		align-items: center;
		height: 100%;
		padding: var(--nav-height) 10vw 40px;
		position: relative;
		gap: 60px;
		width: max-content;
	}

	.timeline-river {
		position: absolute;
		top: 50%;
		left: 0;
		right: 0;
		height: 200px;
		transform: translateY(-50%);
		pointer-events: none;
	}

	.river-line {
		width: 100%;
		height: 100%;
	}

	.timeline-event {
		flex-shrink: 0;
		width: 320px;
		position: relative;
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.timeline-event.above {
		align-self: flex-start;
		margin-top: 20px;
	}

	.timeline-event.below {
		align-self: flex-end;
		margin-bottom: 20px;
	}

	.event-marker {
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.marker-dot {
		width: 14px;
		height: 14px;
		border-radius: 50%;
		border: 3px solid white;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
	}

	.event-card {
		background: white;
		border-radius: var(--radius-lg);
		padding: var(--space-xl);
		box-shadow: 0 4px 24px rgba(45, 42, 38, 0.06);
		margin-top: var(--space-md);
		width: 100%;
		transition: transform 0.3s var(--ease-out), box-shadow 0.3s var(--ease-out);
	}

	.event-card:hover {
		transform: translateY(-4px);
		box-shadow: 0 8px 32px rgba(45, 42, 38, 0.1);
	}

	.event-tag {
		display: inline-block;
		font-family: var(--font-heading);
		font-size: 0.7rem;
		font-weight: 600;
		color: white;
		padding: 3px 10px;
		border-radius: var(--radius-xl);
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.event-date {
		font-family: var(--font-handwritten);
		font-size: 1.1rem;
		color: var(--warm-gray);
		display: block;
		margin-top: var(--space-sm);
	}

	.event-title {
		font-family: var(--font-heading);
		font-weight: 700;
		font-size: 1.15rem;
		margin-top: var(--space-sm);
		color: var(--charcoal);
	}

	.event-desc {
		font-size: 0.9rem;
		color: var(--warm-gray);
		margin-top: var(--space-sm);
		line-height: 1.6;
	}

	/* Mobile vertical timeline */
	.timeline-vertical {
		position: relative;
		padding-left: 40px;
		max-width: 600px;
		margin: 0 auto;
	}

	.timeline-line {
		position: absolute;
		left: 15px;
		top: 0;
		bottom: 0;
		width: 2px;
		background: var(--sand);
	}

	.v-event {
		position: relative;
		margin-bottom: var(--space-2xl);
	}

	.v-marker {
		position: absolute;
		left: -33px;
		top: 8px;
		width: 12px;
		height: 12px;
		border-radius: 50%;
		border: 3px solid var(--linen);
	}

	.v-card {
		background: white;
		border-radius: var(--radius-md);
		padding: var(--space-lg);
		box-shadow: 0 2px 12px rgba(45, 42, 38, 0.05);
	}

	@media (max-width: 768px) {
		.timeline-track:not(.mobile) {
			display: none;
		}
	}
</style>
