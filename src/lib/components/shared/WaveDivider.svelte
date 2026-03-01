<script lang="ts">
	interface Props {
		flip?: boolean;
		color?: string;
	}

	let { flip = false, color = 'var(--cream)' }: Props = $props();
</script>

<div class="wave-divider" class:flip>
	<svg viewBox="0 0 1440 100" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
		<path
			d="M0,40 C240,100 480,0 720,50 C960,100 1200,10 1440,40 L1440,100 L0,100 Z"
			fill={color}
		/>
	</svg>
</div>

<style>
	.wave-divider {
		position: absolute;
		bottom: -1px;
		left: 0;
		right: 0;
		line-height: 0;
		overflow: hidden;
	}

	.wave-divider.flip {
		bottom: auto;
		top: -1px;
		transform: rotate(180deg);
	}

	svg {
		width: 100%;
		height: 60px;
		display: block;
	}

	@media (min-width: 768px) {
		svg {
			height: 80px;
		}
	}

	@media (min-width: 1024px) {
		svg {
			height: 100px;
		}
	}
</style>
