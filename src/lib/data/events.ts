import type { TimelineEvent } from '$lib/types';

export const events: TimelineEvent[] = [
	{
		id: 'opening',
		date: '16 Juni',
		title: 'Opening Lustrumweek',
		description: 'De aftrap van het 16e lustrum met een spectaculair openingsfeest op de Wedren. Live muziek, food trucks en de onthulling van het lustrumthema.',
		tag: 'Feest',
		tagColor: 'var(--coral)'
	},
	{
		id: 'regatta',
		date: '17 Juni',
		title: 'Lustrum Regatta',
		description: 'De grootste regatta van het jaar op het Maas-Waalkanaal. Oud-leden nemen het op tegen huidige roeiers in een legendarische race.',
		tag: 'Sport',
		tagColor: 'var(--canal-blue)'
	},
	{
		id: 'gala',
		date: '18 Juni',
		title: 'Gouden Gala',
		description: 'Een chique avond in het Valkhofpark met live orkest, champagne en een driegangendiner. Dresscode: golden hour chic.',
		tag: 'Gala',
		tagColor: 'var(--gold)'
	},
	{
		id: 'cantus',
		date: '19 Juni',
		title: 'Mega Cantus',
		description: 'De grootste cantus in de geschiedenis van Phocas. Meer dan 500 roeiers zingen samen de sterren van de hemel.',
		tag: 'Traditie',
		tagColor: 'var(--sage)'
	},
	{
		id: 'alumni',
		date: '20 Juni',
		title: 'Oud-Ledendag',
		description: 'Een dag vol herinneringen met rondleidingen door de vernieuwde loods, een fotowand door de jaren heen en een speciale reünie-borrel.',
		tag: 'Reünie',
		tagColor: 'var(--lavender)'
	},
	{
		id: 'festival',
		date: '21 Juni',
		title: 'Zomerfeest aan de Waal',
		description: 'Het ultieme zomerfeest op een festivalterrein langs de Waal. Drie stages, bekende DJ\'s en de langste zonsondergang van het jaar.',
		tag: 'Festival',
		tagColor: 'var(--sunset)'
	},
	{
		id: 'closing',
		date: '22 Juni',
		title: 'Slotceremonie & Vuurwerk',
		description: 'Een emotioneel afscheid met toespraken, de lustrumfilm en een adembenemend vuurwerkshow boven het kanaal.',
		tag: 'Afsluiting',
		tagColor: 'var(--amber)'
	}
];
