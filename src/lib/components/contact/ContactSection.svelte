<script lang="ts">
	import SectionHeading from '$lib/components/shared/SectionHeading.svelte';
	import ScrollReveal from '$lib/components/shared/ScrollReveal.svelte';
</script>

<section class="section contact-section" id="contact">
	<div class="section-inner">
		<ScrollReveal>
			<SectionHeading subtitle="Vragen?">Contact</SectionHeading>
		</ScrollReveal>

		<div class="contact-grid">
			<ScrollReveal delay={100}>
				<div class="contact-card">
					<div class="contact-icon">📧</div>
					<h3 class="contact-label">E-mail</h3>
					<a href="mailto:lustrum@nsrvphocas.nl" class="contact-value">lustrum@nsrvphocas.nl</a>
				</div>
			</ScrollReveal>

			<ScrollReveal delay={200}>
				<div class="contact-card">
					<div class="contact-icon">📍</div>
					<h3 class="contact-label">Locatie</h3>
					<p class="contact-value">Waalhaven 1<br />6541 AZ Nijmegen</p>
				</div>
			</ScrollReveal>

			<ScrollReveal delay={300}>
				<div class="contact-card">
					<div class="contact-icon">📱</div>
					<h3 class="contact-label">Socials</h3>
					<div class="social-links">
						<a href="https://instagram.com/nsrvphocas" target="_blank" rel="noopener" class="social-link">Instagram</a>
						<a href="https://facebook.com/nsrvphocas" target="_blank" rel="noopener" class="social-link">Facebook</a>
						<a href="https://linkedin.com/company/nsrvphocas" target="_blank" rel="noopener" class="social-link">LinkedIn</a>
					</div>
				</div>
			</ScrollReveal>
		</div>

		<ScrollReveal delay={400}>
			<div class="contact-note">
				<p class="note-text">
					De lustrumcommissie staat voor je klaar! Heb je vragen over tickets, het programma
					of wil je sponsor worden? Neem gerust contact op.
				</p>
			</div>
		</ScrollReveal>
	</div>
</section>

<style>
	.contact-section {
		background: var(--linen);
		padding-bottom: var(--space-4xl);
	}

	.contact-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: var(--space-xl);
		margin-bottom: var(--space-3xl);
	}

	.contact-card {
		background: white;
		border-radius: var(--radius-lg);
		padding: var(--space-2xl);
		text-align: center;
		box-shadow: 0 2px 16px rgba(45, 42, 38, 0.04);
		transition: transform 0.3s var(--ease-out);
	}

	.contact-card:hover {
		transform: translateY(-4px);
	}

	.contact-icon {
		font-size: 2rem;
		margin-bottom: var(--space-md);
	}

	.contact-label {
		font-family: var(--font-heading);
		font-weight: 600;
		font-size: 0.85rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: var(--warm-gray);
		margin-bottom: var(--space-md);
	}

	.contact-value {
		font-size: 0.95rem;
		color: var(--charcoal);
		line-height: 1.6;
	}

	a.contact-value {
		color: var(--canal-blue);
		transition: color 0.2s;
	}

	a.contact-value:hover {
		color: var(--gold);
	}

	.social-links {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
	}

	.social-link {
		font-size: 0.95rem;
		color: var(--canal-blue);
		transition: color 0.2s;
	}

	.social-link:hover {
		color: var(--gold);
	}

	.contact-note {
		max-width: 600px;
		margin: 0 auto;
		text-align: center;
	}

	.note-text {
		font-family: var(--font-handwritten);
		font-size: 1.15rem;
		color: var(--warm-gray);
		line-height: 1.7;
	}

	@media (max-width: 768px) {
		.contact-grid {
			grid-template-columns: 1fr;
			max-width: 400px;
			margin: 0 auto var(--space-3xl);
		}
	}
</style>
