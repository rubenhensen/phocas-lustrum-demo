<script lang="ts">
	import ScrollReveal from '$lib/components/shared/ScrollReveal.svelte';
	import SectionHeading from '$lib/components/shared/SectionHeading.svelte';
</script>

<svelte:head>
	<title>Contact — XVI Lustrum Phocas</title>
</svelte:head>

<div class="contact-page">
	<div class="contact-hero">
		<ScrollReveal>
			<SectionHeading subtitle="Neem contact op">Contact</SectionHeading>
		</ScrollReveal>
	</div>

	<div class="contact-content">
		<ScrollReveal>
			<div class="contact-main">
				<h2>Lustrumcommissie</h2>
				<p>
					Heb je vragen over het 16e lustrum van Phocas? De lustrumcommissie staat voor je klaar.
					Of het nu gaat over tickets, het programma, sponsormogelijkheden of iets anders — we
					horen graag van je.
				</p>

				<div class="contact-details">
					<div class="detail-row">
						<span class="detail-label">E-mail</span>
						<a href="mailto:lustrum@nsrvphocas.nl">lustrum@nsrvphocas.nl</a>
					</div>
					<div class="detail-row">
						<span class="detail-label">Telefoon</span>
						<a href="tel:+31241234567">024 - 123 4567</a>
					</div>
					<div class="detail-row">
						<span class="detail-label">Adres</span>
						<span>Waalhaven 1, 6541 AZ Nijmegen</span>
					</div>
				</div>
			</div>
		</ScrollReveal>

		<ScrollReveal delay={200}>
			<div class="contact-socials">
				<h3>Volg ons</h3>
				<p>Blijf op de hoogte van de laatste lustrum nieuws en aankondigingen.</p>
				<div class="social-grid">
					<a href="https://instagram.com/nsrvphocas" target="_blank" rel="noopener" class="social-card">
						<span class="social-icon">📸</span>
						<span class="social-name">Instagram</span>
						<span class="social-handle">@nsrvphocas</span>
					</a>
					<a href="https://facebook.com/nsrvphocas" target="_blank" rel="noopener" class="social-card">
						<span class="social-icon">👥</span>
						<span class="social-name">Facebook</span>
						<span class="social-handle">N.S.R.V. Phocas</span>
					</a>
					<a href="https://linkedin.com/company/nsrvphocas" target="_blank" rel="noopener" class="social-card">
						<span class="social-icon">💼</span>
						<span class="social-name">LinkedIn</span>
						<span class="social-handle">N.S.R.V. Phocas</span>
					</a>
				</div>
			</div>
		</ScrollReveal>
	</div>
</div>

<style>
	.contact-page {
		padding: calc(var(--nav-height) + var(--space-4xl)) var(--space-xl) var(--space-5xl);
		max-width: var(--max-width);
		margin: 0 auto;
	}

	.contact-hero {
		margin-bottom: var(--space-3xl);
	}

	.contact-content {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: var(--space-4xl);
	}

	.contact-main h2 {
		font-family: var(--font-heading);
		font-weight: 700;
		font-size: 1.75rem;
		margin-bottom: var(--space-lg);
	}

	.contact-main p {
		color: var(--warm-gray);
		line-height: 1.7;
		margin-bottom: var(--space-2xl);
	}

	.contact-details {
		display: flex;
		flex-direction: column;
		gap: var(--space-lg);
	}

	.detail-row {
		display: flex;
		flex-direction: column;
		gap: var(--space-xs);
	}

	.detail-label {
		font-family: var(--font-heading);
		font-size: 0.8rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: var(--warm-gray);
	}

	.detail-row a,
	.detail-row span:not(.detail-label) {
		font-size: 1rem;
		color: var(--charcoal);
	}

	.detail-row a {
		color: var(--canal-blue);
		transition: color 0.2s;
	}

	.detail-row a:hover {
		color: var(--gold);
	}

	.contact-socials h3 {
		font-family: var(--font-heading);
		font-weight: 700;
		font-size: 1.3rem;
		margin-bottom: var(--space-sm);
	}

	.contact-socials > p {
		color: var(--warm-gray);
		margin-bottom: var(--space-xl);
	}

	.social-grid {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
	}

	.social-card {
		display: flex;
		align-items: center;
		gap: var(--space-md);
		background: white;
		padding: var(--space-lg);
		border-radius: var(--radius-md);
		box-shadow: 0 2px 12px rgba(45, 42, 38, 0.04);
		transition: transform 0.2s var(--ease-out), box-shadow 0.2s;
	}

	.social-card:hover {
		transform: translateY(-2px);
		box-shadow: 0 6px 20px rgba(45, 42, 38, 0.08);
	}

	.social-icon {
		font-size: 1.5rem;
	}

	.social-name {
		font-family: var(--font-heading);
		font-weight: 600;
		font-size: 0.95rem;
	}

	.social-handle {
		margin-left: auto;
		font-size: 0.85rem;
		color: var(--warm-gray);
	}

	@media (max-width: 768px) {
		.contact-content {
			grid-template-columns: 1fr;
			gap: var(--space-3xl);
		}
	}
</style>
