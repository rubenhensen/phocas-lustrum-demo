import type { TicketTier } from '$lib/types';

export const tickets: TicketTier[] = [
	{
		id: 'normaal',
		name: 'Normaal',
		price: 85,
		tier: 'normal',
		features: [
			'Toegang tot alle openbare evenementen',
			'Lustrumband',
			'Welkomstdrankje bij opening',
			'Lustrum goodie bag'
		]
	},
	{
		id: 'vip',
		name: 'VIP',
		price: 145,
		tier: 'vip',
		features: [
			'Alles van Normaal',
			'Toegang tot het Gouden Gala',
			'VIP-gebied bij het Zomerfeest',
			'Exclusief lustrum polo shirt',
			'Priority boarding bij de Regatta'
		]
	},
	{
		id: 'vip-plus',
		name: 'VIP+',
		price: 195,
		tier: 'vip-plus',
		badge: 'Beste Deal',
		features: [
			'Alles van VIP',
			'Driegangendiner bij het Gala',
			'Backstage access bij het festival',
			'Persoonlijke lustrum foto sessie',
			'Limited edition lustrum riem',
			'Afterparty met de lustrumcommissie'
		]
	}
];
