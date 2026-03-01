<script lang="ts">
	const year = new Date().getFullYear();
</script>

<footer class="footer">
	<div class="footer-inner">
		<div class="footer-brand">
			<span class="footer-logo">PHOCAS XVI</span>
			<p class="footer-tagline">N.S.R.V. Phocas — Sinds 1947</p>
			<p class="footer-subtitle">16e Lustrum · Nijmegen</p>
		</div>

		<div class="footer-links">
			<div class="footer-col">
				<h4>Lustrum</h4>
				<a href="#about">Over het Lustrum</a>
				<a href="#timeline">Programma</a>
				<a href="#gallery">Galerij</a>
				<a href="#tickets">Tickets</a>
			</div>
			<div class="footer-col">
				<h4>Phocas</h4>
				<a href="https://nsrvphocas.nl" target="_blank" rel="noopener">Hoofdsite</a>
				<a href="#sponsors">Sponsors</a>
				<a href="#contact">Contact</a>
			</div>
			<div class="footer-col">
				<h4>Socials</h4>
				<a href="https://instagram.com/nsrvphocas" target="_blank" rel="noopener">Instagram</a>
				<a href="https://facebook.com/nsrvphocas" target="_blank" rel="noopener">Facebook</a>
				<a href="https://linkedin.com/company/nsrvphocas" target="_blank" rel="noopener">LinkedIn</a>
			</div>
		</div>

		<div class="footer-bottom">
			<p>&copy; {year} N.S.R.V. Phocas. Met liefde gemaakt door de Lustrumcommissie.</p>
		</div>
	</div>
</footer>

<style>
	.footer {
		background: var(--charcoal);
		color: var(--sand);
		padding: var(--space-4xl) var(--space-xl) var(--space-xl);
	}

	.footer-inner {
		max-width: var(--max-width);
		margin: 0 auto;
	}

	.footer-brand {
		margin-bottom: var(--space-3xl);
	}

	.footer-logo {
		font-family: var(--font-display);
		font-weight: 900;
		font-size: 1.75rem;
		color: var(--gold);
		letter-spacing: 0.05em;
	}

	.footer-tagline {
		margin-top: var(--space-sm);
		font-size: 0.95rem;
		opacity: 0.7;
	}

	.footer-subtitle {
		font-family: var(--font-handwritten);
		font-size: 1.1rem;
		color: var(--amber);
		margin-top: var(--space-xs);
	}

	.footer-links {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: var(--space-2xl);
		margin-bottom: var(--space-3xl);
		padding-bottom: var(--space-2xl);
		border-bottom: 1px solid rgba(240, 228, 208, 0.15);
	}

	.footer-col h4 {
		font-family: var(--font-heading);
		font-weight: 600;
		font-size: 0.85rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: var(--warm-gray);
		margin-bottom: var(--space-md);
	}

	.footer-col a {
		display: block;
		font-size: 0.9rem;
		padding: var(--space-xs) 0;
		opacity: 0.7;
		transition: opacity 0.2s, color 0.2s;
	}

	.footer-col a:hover {
		opacity: 1;
		color: var(--gold);
	}

	.footer-bottom p {
		font-size: 0.8rem;
		opacity: 0.4;
	}

	@media (max-width: 768px) {
		.footer-links {
			grid-template-columns: 1fr 1fr;
			gap: var(--space-xl);
		}
	}

	@media (max-width: 480px) {
		.footer-links {
			grid-template-columns: 1fr;
		}
	}
</style>
