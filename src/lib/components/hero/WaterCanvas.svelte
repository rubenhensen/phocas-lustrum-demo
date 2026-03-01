<script lang="ts">
	import { onMount } from 'svelte';

	let canvas: HTMLCanvasElement;

	onMount(async () => {
		const { createScene } = await import('$lib/three/sceneSetup');
		const scene = createScene(canvas);
		return () => scene.destroy();
	});
</script>

<canvas bind:this={canvas} class="water-canvas"></canvas>

<style>
	.water-canvas {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}
</style>
