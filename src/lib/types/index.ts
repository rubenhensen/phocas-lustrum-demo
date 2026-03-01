export interface TimelineEvent {
	id: string;
	date: string;
	title: string;
	description: string;
	tag: string;
	tagColor: string;
}

export interface TicketTier {
	id: string;
	name: string;
	price: number;
	features: string[];
	tier: 'normal' | 'vip' | 'vip-plus';
	badge?: string;
}

export interface Sponsor {
	id: string;
	name: string;
	tier: 'gold' | 'silver' | 'bronze';
	logoUrl: string;
}

export interface Photo {
	id: string;
	src: string;
	alt: string;
	caption?: string;
	aspect: 'portrait' | 'landscape' | 'square';
}
