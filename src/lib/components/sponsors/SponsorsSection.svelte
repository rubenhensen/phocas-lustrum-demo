<script lang="ts">
	import { sponsors } from '$lib/data/sponsors';
	import SectionHeading from '$lib/components/shared/SectionHeading.svelte';
	import ScrollReveal from '$lib/components/shared/ScrollReveal.svelte';
	import WaveDivider from '$lib/components/shared/WaveDivider.svelte';

	const goldSponsors = sponsors.filter(s => s.tier === 'gold');
	const silverSponsors = sponsors.filter(s => s.tier === 'silver');
	const bronzeSponsors = sponsors.filter(s => s.tier === 'bronze');
</script>

<section class="section sponsors-section" id="sponsors">
	<div class="section-inner">
		<ScrollReveal>
			<SectionHeading subtitle="Mede mogelijk gemaakt door">Sponsors</SectionHeading>
		</ScrollReveal>

		<div class="sponsor-tier">
			<h3 class="tier-label gold-label">Goud</h3>
			<div class="sponsor-grid gold-grid">
				{#each goldSponsors as sponsor, i}
					<ScrollReveal delay={i * 100}>
						<div class="sponsor-card gold">
							<span class="sponsor-name">{sponsor.name}</span>
						</div>
					</ScrollReveal>
				{/each}
			</div>
		</div>

		<div class="sponsor-tier">
			<h3 class="tier-label">Zilver</h3>
			<div class="sponsor-grid silver-grid">
				{#each silverSponsors as sponsor, i}
					<ScrollReveal delay={i * 80}>
						<div class="sponsor-card silver">
							<span class="sponsor-name">{sponsor.name}</span>
						</div>
					</ScrollReveal>
				{/each}
			</div>
		</div>

		<div class="sponsor-tier">
			<h3 class="tier-label">Brons</h3>
			<div class="sponsor-grid bronze-grid">
				{#each bronzeSponsors as sponsor, i}
					<ScrollReveal delay={i * 60}>
						<div class="sponsor-card bronze">
							<span class="sponsor-name">{sponsor.name}</span>
						</div>
					</ScrollReveal>
				{/each}
			</div>
		</div>
	</div>

	<WaveDivider color="var(--linen)" />
</section>

<style>
	.sponsors-section {
		background: var(--cream);
		padding-bottom: calc(var(--space-5xl) + 60px);
	}

	.sponsor-tier {
		margin-bottom: var(--space-3xl);
	}

	.tier-label {
		font-family: var(--font-handwritten);
		font-size: 1.1rem;
		color: var(--warm-gray);
		text-align: center;
		margin-bottom: var(--space-xl);
	}

	.gold-label {
		color: var(--amber);
	}

	.sponsor-grid {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: var(--space-lg);
	}

	.sponsor-card {
		background: white;
		border-radius: var(--radius-md);
		display: flex;
		align-items: center;
		justify-content: center;
		transition: transform 0.3s var(--ease-out), box-shadow 0.3s var(--ease-out);
		cursor: default;
	}

	.sponsor-card:hover {
		transform: translateY(-4px);
		box-shadow: 0 8px 30px rgba(45, 42, 38, 0.08);
	}

	.sponsor-card.gold {
		width: 220px;
		height: 100px;
		box-shadow: 0 2px 20px rgba(245, 197, 66, 0.1);
		border: 1px solid rgba(245, 197, 66, 0.2);
	}

	.sponsor-card.silver {
		width: 180px;
		height: 80px;
		box-shadow: 0 2px 12px rgba(45, 42, 38, 0.04);
	}

	.sponsor-card.bronze {
		width: 150px;
		height: 65px;
		box-shadow: 0 1px 8px rgba(45, 42, 38, 0.03);
	}

	.sponsor-name {
		font-family: var(--font-heading);
		font-weight: 600;
		color: var(--warm-gray);
	}

	.sponsor-card.gold .sponsor-name {
		font-size: 1.1rem;
		color: var(--charcoal);
	}

	.sponsor-card.silver .sponsor-name {
		font-size: 0.9rem;
	}

	.sponsor-card.bronze .sponsor-name {
		font-size: 0.8rem;
	}

	@media (max-width: 768px) {
		.sponsor-card.gold {
			width: 160px;
			height: 75px;
		}

		.sponsor-card.silver {
			width: 140px;
			height: 65px;
		}

		.sponsor-card.bronze {
			width: 120px;
			height: 55px;
		}
	}
</style>
