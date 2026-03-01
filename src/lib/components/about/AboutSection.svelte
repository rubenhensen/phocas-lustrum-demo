<script lang="ts">
	import ScrollReveal from '$lib/components/shared/ScrollReveal.svelte';
	import WaveDivider from '$lib/components/shared/WaveDivider.svelte';
</script>

<section class="section about" id="about">
	<div class="section-inner">
		<div class="about-grid">
			<div class="about-lead">
				<ScrollReveal>
					<span class="about-label">Est. 1947 · Nijmegen</span>
				</ScrollReveal>
				<ScrollReveal delay={100}>
					<h2 class="about-title">80 jaar op het water.<br />Dit vieren we <em>groots</em>.</h2>
				</ScrollReveal>
			</div>

			<div class="about-body">
				<ScrollReveal delay={200}>
					<p>
						Al bijna 80 jaar vaart N.S.R.V. Phocas over het Maas-Waalkanaal. Van vroege
						ochtendsessies in de mist tot legendarische feesten — roeien bij Phocas is meer
						dan sport. Het is een leven.
					</p>
				</ScrollReveal>
				<ScrollReveal delay={300}>
					<p>
						Elke vijf jaar komen alle generaties samen voor het lustrum. Dit jaar is het de
						<strong>zestiende keer</strong> dat we stilstaan bij alles wat Phocas bijzonder maakt.
						Een week lang transformeert Nijmegen in het toneel van reünies, races, gala's en
						het grootste roeiersfestival van het land.
					</p>
				</ScrollReveal>
				<ScrollReveal delay={400}>
					<p class="about-accent">
						Van oud-leden die terugkomen tot eerstejaars die hun eerste slag slaan — het lustrum
						verbindt iedereen. Dit wordt de zomer die je niet vergeet.
					</p>
				</ScrollReveal>
			</div>

			<div class="about-aside">
				<ScrollReveal delay={350}>
					<div class="stat-card">
						<span class="stat-number">800+</span>
						<span class="stat-label">Leden</span>
					</div>
				</ScrollReveal>
				<ScrollReveal delay={450}>
					<div class="stat-card">
						<span class="stat-number">79</span>
						<span class="stat-label">Jaar geschiedenis</span>
					</div>
				</ScrollReveal>
				<ScrollReveal delay={550}>
					<div class="stat-card">
						<span class="stat-number">7</span>
						<span class="stat-label">Dagen feest</span>
					</div>
				</ScrollReveal>
			</div>
		</div>
	</div>

	<WaveDivider color="var(--linen)" />
</section>

<style>
	.about {
		background: var(--cream);
		padding-top: var(--space-4xl);
		padding-bottom: calc(var(--space-5xl) + 60px);
	}

	.about-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		grid-template-rows: auto auto;
		gap: var(--space-2xl) var(--space-4xl);
	}

	.about-lead {
		grid-column: 1 / -1;
	}

	.about-label {
		font-family: var(--font-handwritten);
		font-size: 1.2rem;
		color: var(--amber);
		display: block;
		margin-bottom: var(--space-md);
	}

	.about-title {
		font-family: var(--font-heading);
		font-weight: 700;
		font-size: clamp(2rem, 5vw, 3.5rem);
		line-height: 1.15;
		color: var(--charcoal);
	}

	.about-title em {
		font-style: normal;
		background: linear-gradient(135deg, var(--gold), var(--sunset));
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
	}

	.about-body {
		display: flex;
		flex-direction: column;
		gap: var(--space-lg);
	}

	.about-body p {
		font-size: 1.05rem;
		line-height: 1.8;
		color: var(--charcoal);
	}

	.about-accent {
		font-family: var(--font-heading);
		font-weight: 500;
		font-size: 1.15rem !important;
		color: var(--canal-blue) !important;
		border-left: 3px solid var(--gold);
		padding-left: var(--space-lg);
	}

	.about-aside {
		display: flex;
		flex-direction: column;
		gap: var(--space-lg);
		align-self: start;
	}

	.stat-card {
		background: white;
		border-radius: var(--radius-lg);
		padding: var(--space-xl) var(--space-2xl);
		display: flex;
		flex-direction: column;
		box-shadow: 0 2px 20px rgba(45, 42, 38, 0.04);
	}

	.stat-number {
		font-family: var(--font-display);
		font-weight: 900;
		font-size: 2.5rem;
		background: linear-gradient(135deg, var(--gold), var(--amber));
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
	}

	.stat-label {
		font-family: var(--font-heading);
		font-size: 0.85rem;
		color: var(--warm-gray);
		margin-top: var(--space-xs);
	}

	@media (max-width: 768px) {
		.about-grid {
			grid-template-columns: 1fr;
			gap: var(--space-2xl);
		}

		.about-aside {
			flex-direction: row;
			flex-wrap: wrap;
			gap: var(--space-md);
		}

		.stat-card {
			flex: 1;
			min-width: 120px;
			padding: var(--space-lg);
		}

		.stat-number {
			font-size: 2rem;
		}
	}
</style>
