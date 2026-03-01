<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		delay?: number;
		duration?: number;
		y?: number;
		children: Snippet;
	}

	let { delay = 0, duration = 600, y = 30, children }: Props = $props();

	let el: HTMLDivElement;
	let visible = $state(false);

	$effect(() => {
		if (!el) return;

		const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (prefersReduced) {
			visible = true;
			return;
		}

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setTimeout(() => { visible = true; }, delay);
					observer.disconnect();
				}
			},
			{ threshold: 0.15 }
		);

		observer.observe(el);
		return () => observer.disconnect();
	});
</script>

<div
	bind:this={el}
	class="scroll-reveal"
	class:visible
	style="--reveal-duration: {duration}ms; --reveal-y: {y}px;"
>
	{@render children()}
</div>

<style>
	.scroll-reveal {
		opacity: 0;
		transform: translateY(var(--reveal-y));
		transition: opacity var(--reveal-duration) var(--ease-out),
			transform var(--reveal-duration) var(--ease-out);
	}

	.scroll-reveal.visible {
		opacity: 1;
		transform: translateY(0);
	}
</style>
