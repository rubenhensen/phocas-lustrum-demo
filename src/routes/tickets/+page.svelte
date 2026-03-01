<script lang="ts">
	import { tickets } from '$lib/data/tickets';
	import ScrollReveal from '$lib/components/shared/ScrollReveal.svelte';
	import SectionHeading from '$lib/components/shared/SectionHeading.svelte';
</script>

<svelte:head>
	<title>Tickets — XVI Lustrum Phocas</title>
</svelte:head>

<div class="tickets-page">
	<div class="tickets-hero">
		<ScrollReveal>
			<SectionHeading subtitle="Kies jouw ervaring">Tickets</SectionHeading>
		</ScrollReveal>
		<ScrollReveal delay={200}>
			<p class="tickets-intro">
				Elke ticket geeft je toegang tot een onvergetelijke lustrumweek.
				Upgrade naar VIP of VIP+ voor de ultieme ervaring.
			</p>
		</ScrollReveal>
	</div>

	<div class="tickets-detail-grid">
		{#each tickets as ticket, i}
			<ScrollReveal delay={i * 150}>
				<div class="detail-card {ticket.tier}">
					{#if ticket.badge}
						<div class="detail-badge">{ticket.badge}</div>
					{/if}
					<h2 class="detail-name">{ticket.name}</h2>
					<div class="detail-price">
						<span class="detail-currency">€</span>{ticket.price}
					</div>
					<ul class="detail-features">
						{#each ticket.features as feature}
							<li>✓ {feature}</li>
						{/each}
					</ul>
					<button class="detail-cta">Koop {ticket.name} Ticket</button>
				</div>
			</ScrollReveal>
		{/each}
	</div>

	<ScrollReveal delay={600}>
		<div class="tickets-faq">
			<h3>Veelgestelde vragen</h3>
			<div class="faq-item">
				<h4>Kan ik mijn ticket upgraden?</h4>
				<p>Ja! Je kunt tot 1 juni je ticket upgraden naar een hoger tier. Neem contact op met de lustrumcommissie.</p>
			</div>
			<div class="faq-item">
				<h4>Is mijn ticket overdraagbaar?</h4>
				<p>Tickets zijn persoonlijk en niet overdraagbaar. Neem contact op als je speciale omstandigheden hebt.</p>
			</div>
			<div class="faq-item">
				<h4>Kan ik los kaartjes kopen voor individuele evenementen?</h4>
				<p>Enkele evenementen zijn los toegankelijk. Meer informatie volgt binnenkort op onze socials.</p>
			</div>
		</div>
	</ScrollReveal>
</div>

<style>
	.tickets-page {
		padding: calc(var(--nav-height) + var(--space-4xl)) var(--space-xl) var(--space-5xl);
		max-width: var(--max-width);
		margin: 0 auto;
	}

	.tickets-hero {
		text-align: center;
		margin-bottom: var(--space-4xl);
	}

	.tickets-intro {
		font-size: 1.1rem;
		color: var(--warm-gray);
		max-width: 500px;
		margin: 0 auto;
		line-height: 1.7;
	}

	.tickets-detail-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: var(--space-xl);
		margin-bottom: var(--space-5xl);
	}

	.detail-card {
		background: white;
		border-radius: var(--radius-lg);
		padding: var(--space-2xl);
		position: relative;
		box-shadow: 0 4px 24px rgba(45, 42, 38, 0.06);
	}

	.detail-card.normal {
		border-top: 4px solid var(--gold);
	}

	.detail-card.vip {
		border: 2px solid var(--amber);
	}

	.detail-card.vip-plus {
		border: 2px solid var(--sunset);
		transform: scale(1.03);
	}

	.detail-badge {
		position: absolute;
		top: -12px;
		right: var(--space-xl);
		background: var(--gold);
		color: var(--charcoal);
		font-family: var(--font-heading);
		font-size: 0.75rem;
		font-weight: 700;
		text-transform: uppercase;
		padding: 4px 14px;
		border-radius: var(--radius-xl);
	}

	.detail-name {
		font-family: var(--font-heading);
		font-weight: 700;
		font-size: 1.5rem;
		margin-bottom: var(--space-md);
	}

	.detail-price {
		font-family: var(--font-display);
		font-weight: 900;
		font-size: 3rem;
		margin-bottom: var(--space-xl);
	}

	.detail-currency {
		font-size: 1.5rem;
		color: var(--warm-gray);
	}

	.detail-features {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
		margin-bottom: var(--space-2xl);
	}

	.detail-features li {
		font-size: 0.95rem;
		color: var(--charcoal);
		line-height: 1.5;
	}

	.detail-cta {
		display: block;
		text-align: center;
		font-family: var(--font-heading);
		font-weight: 600;
		background: var(--gold);
		color: var(--charcoal);
		padding: var(--space-md) var(--space-xl);
		border-radius: var(--radius-xl);
		transition: transform 0.2s var(--ease-out), box-shadow 0.2s;
	}

	.detail-cta:hover {
		transform: scale(1.05);
		box-shadow: 0 4px 20px rgba(245, 197, 66, 0.3);
	}

	.tickets-faq {
		max-width: 700px;
		margin: 0 auto;
	}

	.tickets-faq h3 {
		font-family: var(--font-heading);
		font-size: 1.5rem;
		margin-bottom: var(--space-2xl);
		text-align: center;
	}

	.faq-item {
		margin-bottom: var(--space-xl);
		padding-bottom: var(--space-xl);
		border-bottom: 1px solid var(--sand);
	}

	.faq-item h4 {
		font-family: var(--font-heading);
		font-weight: 600;
		font-size: 1rem;
		margin-bottom: var(--space-sm);
	}

	.faq-item p {
		font-size: 0.95rem;
		color: var(--warm-gray);
		line-height: 1.6;
	}

	@media (max-width: 1024px) {
		.tickets-detail-grid {
			grid-template-columns: 1fr;
			max-width: 420px;
			margin: 0 auto var(--space-5xl);
		}

		.detail-card.vip-plus {
			transform: none;
		}
	}
</style>
