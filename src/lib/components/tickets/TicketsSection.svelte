<script lang="ts">
	import { tickets } from '$lib/data/tickets';
	import SectionHeading from '$lib/components/shared/SectionHeading.svelte';
	import ScrollReveal from '$lib/components/shared/ScrollReveal.svelte';
	import WaveDivider from '$lib/components/shared/WaveDivider.svelte';
</script>

<section class="section tickets-section" id="tickets">
	<WaveDivider flip color="var(--linen)" />

	<div class="section-inner">
		<ScrollReveal>
			<SectionHeading subtitle="Wees erbij">Tickets</SectionHeading>
		</ScrollReveal>

		<div class="ticket-grid">
			{#each tickets as ticket, i}
				<ScrollReveal delay={i * 150}>
					<div class="ticket-card {ticket.tier}">
						{#if ticket.badge}
							<div class="ticket-badge">{ticket.badge}</div>
						{/if}
						<div class="ticket-header">
							<h3 class="ticket-name">{ticket.name}</h3>
							<div class="ticket-price">
								<span class="price-currency">€</span>
								<span class="price-amount">{ticket.price}</span>
							</div>
						</div>
						<ul class="ticket-features">
							{#each ticket.features as feature}
								<li class="ticket-feature">
									<span class="feature-check">✓</span>
									{feature}
								</li>
							{/each}
						</ul>
						<a href="/tickets" class="ticket-cta {ticket.tier}">
							{ticket.tier === 'vip-plus' ? 'Kies VIP+' : ticket.tier === 'vip' ? 'Kies VIP' : 'Kies Normaal'}
						</a>
					</div>
				</ScrollReveal>
			{/each}
		</div>
	</div>

	<WaveDivider color="var(--cream)" />
</section>

<style>
	.tickets-section {
		background: var(--linen);
		padding-bottom: calc(var(--space-5xl) + 60px);
	}

	.ticket-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: var(--space-xl);
		align-items: start;
	}

	.ticket-card {
		background: white;
		border-radius: var(--radius-lg);
		padding: var(--space-2xl);
		position: relative;
		transition: transform 0.3s var(--ease-out), box-shadow 0.3s var(--ease-out);
		box-shadow: 0 2px 20px rgba(45, 42, 38, 0.05);
	}

	.ticket-card:hover {
		transform: translateY(-6px);
		box-shadow: 0 12px 40px rgba(45, 42, 38, 0.1);
	}

	/* Normal tier */
	.ticket-card.normal {
		border-top: 4px solid var(--gold);
	}

	/* VIP tier */
	.ticket-card.vip {
		border: 2px solid transparent;
		background-image: linear-gradient(white, white), linear-gradient(135deg, var(--gold), var(--amber), var(--sunset));
		background-origin: border-box;
		background-clip: padding-box, border-box;
	}

	.ticket-card.vip::after {
		content: '';
		position: absolute;
		inset: -1px;
		border-radius: var(--radius-lg);
		background: linear-gradient(135deg, var(--gold), var(--amber), var(--sunset));
		z-index: -1;
		opacity: 0;
		transition: opacity 0.5s;
		animation: shimmer 3s ease-in-out infinite;
	}

	.ticket-card.vip:hover::after {
		opacity: 1;
	}

	/* VIP+ tier */
	.ticket-card.vip-plus {
		transform: scale(1.04);
		border: 2px solid transparent;
		background-image: linear-gradient(white, white), linear-gradient(135deg, var(--gold), var(--coral), var(--lavender), var(--sky-blue), var(--gold));
		background-origin: border-box;
		background-clip: padding-box, border-box;
		background-size: 100% 100%, 300% 300%;
		animation: holographic 6s ease-in-out infinite;
	}

	.ticket-card.vip-plus:hover {
		transform: scale(1.04) translateY(-6px);
	}

	@keyframes holographic {
		0%, 100% { background-position: 0% 0%, 0% 50%; }
		50% { background-position: 0% 0%, 100% 50%; }
	}

	@keyframes shimmer {
		0%, 100% { opacity: 0; }
		50% { opacity: 0.15; }
	}

	.ticket-badge {
		position: absolute;
		top: -12px;
		right: var(--space-xl);
		background: linear-gradient(135deg, var(--gold), var(--amber));
		color: var(--charcoal);
		font-family: var(--font-heading);
		font-size: 0.75rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		padding: 6px 16px;
		border-radius: var(--radius-xl);
		box-shadow: 0 4px 12px rgba(245, 197, 66, 0.3);
	}

	.ticket-header {
		margin-bottom: var(--space-xl);
		padding-bottom: var(--space-xl);
		border-bottom: 1px solid var(--sand);
	}

	.ticket-name {
		font-family: var(--font-heading);
		font-weight: 700;
		font-size: 1.3rem;
		color: var(--charcoal);
	}

	.ticket-price {
		margin-top: var(--space-md);
		display: flex;
		align-items: baseline;
		gap: 4px;
	}

	.price-currency {
		font-family: var(--font-heading);
		font-size: 1.2rem;
		color: var(--warm-gray);
	}

	.price-amount {
		font-family: var(--font-display);
		font-weight: 900;
		font-size: 3rem;
		line-height: 1;
		background: linear-gradient(135deg, var(--charcoal), var(--canal-blue));
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
	}

	.ticket-features {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
		margin-bottom: var(--space-2xl);
	}

	.ticket-feature {
		display: flex;
		align-items: flex-start;
		gap: var(--space-sm);
		font-size: 0.9rem;
		color: var(--charcoal);
		line-height: 1.4;
	}

	.feature-check {
		color: var(--sage);
		font-weight: 700;
		flex-shrink: 0;
		margin-top: 1px;
	}

	.ticket-cta {
		display: block;
		text-align: center;
		font-family: var(--font-heading);
		font-weight: 600;
		font-size: 0.95rem;
		padding: var(--space-md) var(--space-xl);
		border-radius: var(--radius-xl);
		transition: transform 0.2s var(--ease-out), box-shadow 0.2s var(--ease-out);
	}

	.ticket-cta.normal {
		background: var(--sand);
		color: var(--charcoal);
	}

	.ticket-cta.vip {
		background: linear-gradient(135deg, var(--gold), var(--amber));
		color: var(--charcoal);
	}

	.ticket-cta.vip-plus {
		background: linear-gradient(135deg, var(--gold), var(--sunset));
		color: white;
	}

	.ticket-cta:hover {
		transform: scale(1.05);
		box-shadow: 0 4px 20px rgba(245, 197, 66, 0.3);
	}

	@media (max-width: 1024px) {
		.ticket-grid {
			grid-template-columns: 1fr;
			max-width: 420px;
			margin: 0 auto;
		}

		.ticket-card.vip-plus {
			transform: none;
		}

		.ticket-card.vip-plus:hover {
			transform: translateY(-6px);
		}
	}
</style>
