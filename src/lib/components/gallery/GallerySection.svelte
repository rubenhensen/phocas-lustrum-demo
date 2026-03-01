<script lang="ts">
	import { photos } from '$lib/data/photos';
	import SectionHeading from '$lib/components/shared/SectionHeading.svelte';
	import ScrollReveal from '$lib/components/shared/ScrollReveal.svelte';
	import WaveDivider from '$lib/components/shared/WaveDivider.svelte';

	// Split photos into zones
	const masonryPhotos = photos.slice(0, 6);
	const polaroidPhotos = photos.slice(6, 10);
	const stripPhotos = photos.slice(4, 9);

	// Deterministic rotations
	const rotations = [-3, 2, -1.5, 4, -2, 1, 3, -4, 2.5, -1, 3.5, -2.5];

	function getPlaceholderGradient(index: number): string {
		const gradients = [
			'linear-gradient(135deg, #F5C542, #F2A154)',
			'linear-gradient(135deg, #2E6B8A, #5BA4C9)',
			'linear-gradient(135deg, #E86F3A, #F2A154)',
			'linear-gradient(135deg, #7FB685, #5BA4C9)',
			'linear-gradient(135deg, #B8A9D4, #FF6B6B)',
			'linear-gradient(135deg, #F2A154, #E86F3A)',
			'linear-gradient(135deg, #5BA4C9, #2E6B8A)',
			'linear-gradient(135deg, #FF6B6B, #F5C542)',
			'linear-gradient(135deg, #7FB685, #F5C542)',
			'linear-gradient(135deg, #2E6B8A, #B8A9D4)',
			'linear-gradient(135deg, #F5C542, #7FB685)',
			'linear-gradient(135deg, #E86F3A, #FF6B6B)'
		];
		return gradients[index % gradients.length];
	}
</script>

<section class="section gallery" id="gallery">
	<ScrollReveal>
		<SectionHeading subtitle="Beelden van Phocas">Galerij</SectionHeading>
	</ScrollReveal>

	<!-- Zone 1: Masonry Grid -->
	<div class="gallery-zone masonry-zone">
		<div class="masonry-grid">
			{#each masonryPhotos as photo, i}
				<ScrollReveal delay={i * 80}>
					<div
						class="masonry-item"
						class:tall={photo.aspect === 'portrait'}
						style="transform: rotate({rotations[i] * 0.3}deg)"
					>
						<div class="photo-placeholder" style="background: {getPlaceholderGradient(i)}">
							<span class="photo-icon">📷</span>
						</div>
						{#if photo.caption}
							<span class="masonry-caption">{photo.caption}</span>
						{/if}
					</div>
				</ScrollReveal>
			{/each}
		</div>
	</div>

	<!-- Zone 2: Polaroid Scatter -->
	<div class="gallery-zone polaroid-zone">
		<div class="polaroid-container">
			{#each polaroidPhotos as photo, i}
				<ScrollReveal delay={i * 120}>
					<div
						class="polaroid"
						style="transform: rotate({rotations[i + 6]}deg); --offset-x: {(i - 1.5) * 30}px; --offset-y: {Math.sin(i * 1.5) * 20}px;"
					>
						<div class="polaroid-image" style="background: {getPlaceholderGradient(i + 6)}">
							<span class="photo-icon">📷</span>
						</div>
						<div class="polaroid-footer">
							<span class="polaroid-caption">{photo.caption || photo.alt}</span>
						</div>
					</div>
				</ScrollReveal>
			{/each}
		</div>
	</div>

	<!-- Zone 3: Diagonal Strip -->
	<div class="gallery-zone strip-zone">
		<div class="strip-container">
			<div class="strip-scroll">
				{#each stripPhotos as photo, i}
					<div class="strip-item">
						<div class="strip-image" style="background: {getPlaceholderGradient(i + 3)}">
							<span class="photo-icon">📷</span>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>

	<WaveDivider color="var(--linen)" />
</section>

<style>
	.gallery {
		background: var(--cream);
		padding-bottom: calc(var(--space-5xl) + 60px);
		overflow: hidden;
	}

	.gallery-zone {
		margin-bottom: var(--space-4xl);
	}

	/* ===== Masonry Grid ===== */
	.masonry-grid {
		max-width: var(--max-width);
		margin: 0 auto;
		columns: 3;
		column-gap: var(--space-lg);
	}

	.masonry-item {
		break-inside: avoid;
		margin-bottom: var(--space-lg);
		border-radius: var(--radius-md);
		overflow: hidden;
		position: relative;
		transition: transform 0.3s var(--ease-out);
	}

	.masonry-item:hover {
		transform: rotate(0deg) !important;
	}

	.photo-placeholder {
		width: 100%;
		aspect-ratio: 4 / 3;
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: var(--radius-md);
	}

	.masonry-item.tall .photo-placeholder {
		aspect-ratio: 3 / 4;
	}

	.photo-icon {
		font-size: 2rem;
		opacity: 0.5;
	}

	.masonry-caption {
		position: absolute;
		bottom: var(--space-md);
		left: var(--space-md);
		font-family: var(--font-handwritten);
		font-size: 1rem;
		color: white;
		text-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
	}

	/* ===== Polaroid Scatter ===== */
	.polaroid-container {
		display: flex;
		justify-content: center;
		align-items: center;
		gap: var(--space-xl);
		padding: var(--space-2xl) var(--space-xl);
		flex-wrap: wrap;
	}

	.polaroid {
		background: white;
		padding: var(--space-md) var(--space-md) var(--space-xs);
		box-shadow: 0 4px 20px rgba(45, 42, 38, 0.1);
		transition: transform 0.4s var(--ease-out), box-shadow 0.3s var(--ease-out);
		cursor: default;
	}

	.polaroid:hover {
		transform: rotate(0deg) scale(1.05) !important;
		box-shadow: 0 12px 40px rgba(45, 42, 38, 0.15);
		z-index: 2;
	}

	.polaroid-image {
		width: 200px;
		height: 200px;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.polaroid-footer {
		padding: var(--space-md) var(--space-xs);
		text-align: center;
	}

	.polaroid-caption {
		font-family: var(--font-handwritten);
		font-size: 1.1rem;
		color: var(--charcoal);
	}

	/* ===== Diagonal Strip ===== */
	.strip-zone {
		overflow: hidden;
	}

	.strip-container {
		transform: rotate(-3deg);
		margin: var(--space-2xl) calc(var(--space-2xl) * -1);
	}

	.strip-scroll {
		display: flex;
		gap: var(--space-lg);
		padding: var(--space-xl) 0;
	}

	.strip-item {
		flex-shrink: 0;
	}

	.strip-image {
		width: 280px;
		height: 180px;
		border-radius: var(--radius-md);
		display: flex;
		align-items: center;
		justify-content: center;
		box-shadow: 0 4px 20px rgba(45, 42, 38, 0.08);
	}

	@media (max-width: 768px) {
		.masonry-grid {
			columns: 2;
		}

		.polaroid-image {
			width: 150px;
			height: 150px;
		}

		.strip-image {
			width: 200px;
			height: 130px;
		}
	}

	@media (max-width: 480px) {
		.masonry-grid {
			columns: 1;
			max-width: 400px;
		}
	}
</style>
