import { lazy } from 'react';
import type { Route } from './+types/content';

import { LazySection } from '@/components/sections/main-page/LazySection';
import { getMainPageData } from '@/lib/pageData';

import {
	AdvantageType,
	GalleryImageType,
	HallType,
	QuestionType,
} from '@/types/types';

const SliderBlock = lazy(
	() => import('@/components/sections/main-page/SliderBlock'),
);
const PresentBanner = lazy(
	() => import('@/components/sections/main-page/PresentBanner'),
);
const DiscountBlock = lazy(
	() => import('@/components/sections/main-page/DiscountBlock'),
);
const GalleryBlock = lazy(
	() => import('@/components/sections/main-page/GalleryBlock'),
);
const Questions = lazy(
	() => import('@/components/sections/main-page/Questions'),
);
const WhyAreWe = lazy(() => import('@/components/sections/main-page/WhyAreWe'));

export interface ResponseData {
	faqs: QuestionType[];
	advantages: AdvantageType[];
	mainSlides: HallType[];
	galleryImages: GalleryImageType[];
}
export interface MainPageProps {
	data?: ResponseData | undefined;
	error?: string | undefined;
}

export async function clientLoader() {
	try {
		const data = getMainPageData();
		return { data };
	} catch (e) {
		return { error: e instanceof Error ? e.message : String(e) };
	}
}

export default function ContentLayout({ loaderData }: Route.ComponentProps) {
	const { data, error } = loaderData;

	return (
		<>
			<LazySection
				message="Не удалось загрузить слайдер"
				loaderHeight="600px"
			>
				<SliderBlock data={data?.mainSlides} {...{ error }} />
			</LazySection>
			<LazySection
				message="Не удалось загрузить преимущества"
				loaderHeight="420px"
			>
				<WhyAreWe data={data?.advantages} {...{ error }} />
			</LazySection>
			<LazySection
				message="Не удалось загрузить баннер"
				loaderHeight="320px"
			>
				<PresentBanner />
			</LazySection>
			<LazySection
				message="Не удалось загрузить галерею"
				loaderHeight="520px"
			>
				<GalleryBlock
					data={data?.galleryImages.slice(5, 13)}
					{...{ error }}
				/>
			</LazySection>
			<LazySection
				message="Не удалось загрузить форму"
				loaderHeight="420px"
			>
				<DiscountBlock />
			</LazySection>
			<LazySection
				message="Не удалось загрузить вопросы"
				loaderHeight="420px"
			>
				<Questions data={data?.faqs} {...{ error }} />
			</LazySection>
		</>
	);
}
