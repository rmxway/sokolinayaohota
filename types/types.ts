import icomoon from '@/src/assets/fonts/icofont/icofont.json';

export type HallsTypes = 'falcon-yard' | 'big-hall' | 'small-hall';

// Gallery

export type ImageCategory =
	'falcon-yard' | 'big-hall' | 'small-hall' | 'eat' | 'all';

export type GalleryImageType = {
	id?: number;
	alt: string;
	url: string;
	tag?: ImageCategory;
};

// Advantage

export type Advantage = {
	title: 'Вместимость (банкет)' | 'Общая площадь' | 'Вместимость (фуршет)';
	count: number;
	measure?: string;
};

// Hall

export type HallType = {
	name: string;
	order: number;
	pluses: string[];
	advantages: Advantage[];
	description: string[];
	images?: GalleryImageType[];
	tag: HallsTypes;
};

// Advantage

type DescriptionElement = {
	type: 'ul' | 'p';
	values: string[];
};

export type AdvantageType = {
	title: string;
	icon: keyof typeof icomoon;
	description: DescriptionElement[];
};

// Question

export type QuestionType = {
	id?: number;
	question?: string;
	answer?: string;
};
