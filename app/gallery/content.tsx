import { LayoutGroup } from 'framer-motion';
import { lazy, Suspense, useCallback, useState } from 'react';

import { GalleryImageType, ImageCategory } from '@/types/types';
import ErrorBoundary from '@/components/ErrorBoundary';
import { ErrorMessage } from '@/components/ErrorMessage';
import {
	Container,
	FetchedImage,
	Flexbox,
	Grid,
	Title,
} from '@/components/Layout';
import {
	CategoryButton,
	WrapperGalleryPage,
} from '@/components/sections/gallery/styled';
import {
	GalleryImage,
	galleryImageAnimation,
} from '@/components/sections/main-page/GalleryBlock/styled';
import { PageLoader } from '@/components/ui';
import { prefixImages } from '@/services/constants';
import { getImages } from './getImages';

import type { Route } from '../gallery/+types/content';

const ModalGallery = lazy(() => import('@/components/ModalGallery'));

export type CategoryItem = {
	tag: ImageCategory;
	name: string;
};

export interface GalleryPageProps {
	categories: CategoryItem[];
	images: GalleryImageType[];
	error: string;
}

export async function clientLoader(): Promise<GalleryPageProps> {
	const data = await getImages();
	return data;
}

export function GalleryContent({ loaderData }: Route.ComponentProps) {
	const { categories, error, images } = loaderData;

	const [selectedId, setSelectedId] = useState<number>(0);
	const [open, setOpen] = useState(false);
	const [suspended, setSuspended] = useState(false);
	const [currentCategory, setCurrentCategory] =
		useState<ImageCategory>('all');
	const [filteredImages, setFilteredImages] = useState(images);
	const existedCategory = [...new Set(images.map((item) => item.tag))];

	const handleShowImageInModal = (id: number) => {
		setSelectedId(id);
		setOpen(true);
		if (!suspended) setSuspended(true);
	};

	const handleFilterGallery = useCallback(
		(code: ImageCategory) => {
			if (code === 'all') {
				setCurrentCategory('all');
				setFilteredImages(images);
			} else {
				setCurrentCategory(code);
				setFilteredImages([
					...images.filter((item) => item.tag === code),
				]);
			}
			setSelectedId(0);
		},
		[images],
	);

	return (
		<>
			<WrapperGalleryPage>
				<Container $grid $gap={40} $direction="row" $center>
					<Title as="h1">Галерея</Title>
					<Flexbox>
						{categories?.map(
							(category) =>
								(existedCategory.includes(category.tag) ||
									category.tag === 'all') && (
									<CategoryButton
										key={category.tag}
										type="button"
										$active={
											category.tag === currentCategory
										}
										onClick={() =>
											handleFilterGallery(category.tag)
										}
									>
										{category.name}
									</CategoryButton>
								),
						)}
					</Flexbox>
					{filteredImages.length ? (
						<Grid
							$gap={20}
							$direction="row"
							className="gallery-grid"
						>
							<LayoutGroup>
								{filteredImages?.map((image, idx) => (
									<GalleryImage
										layoutRoot
										variants={galleryImageAnimation}
										animate="end"
										exit="start"
										transition={{
											duration: 0.1,
											type: 'tween',
										}}
										key={image.alt}
										onClick={() =>
											handleShowImageInModal(idx)
										}
									>
										<FetchedImage
											src={`${prefixImages}${image.url}`}
											alt={image.alt}
											width={400}
											height={400}
											loading="eager"
										/>
									</GalleryImage>
								))}
							</LayoutGroup>
						</Grid>
					) : (
						<ErrorMessage message={error || 'Нет картинок'} />
					)}
				</Container>
			</WrapperGalleryPage>
			{suspended && (
				<ErrorBoundary message="Не удалось открыть галерею">
					<Suspense key="GalleryPage" fallback={<PageLoader />}>
						<ModalGallery
							key={`modal-${selectedId}`}
							show={open}
							onClose={() => setOpen(false)}
							gallery={filteredImages}
							currentId={selectedId}
						/>
					</Suspense>
				</ErrorBoundary>
			)}
		</>
	);
}

export default GalleryContent;
