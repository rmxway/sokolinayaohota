import { FC, lazy, Suspense, useState } from 'react';

import { GalleryImageType } from '@/types/types';
import { ErrorMessage } from '@/components/ErrorMessage';
import { Container, FetchedImage, Title, Grid } from '@/components/Layout';
import { ButtonUI, PageLoader } from '@/components/ui';
import { prefixImages } from '@/services/constants';

import { GalleryImage, Wrapper } from './styled';
import { Link } from 'react-router';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Mousewheel, Autoplay } from 'swiper/modules';

import 'swiper/css';
import { useBreakpointChange } from '@/hooks';

const ModalGallery = lazy(() => import('@/components/ModalGallery'));

/** Данные для галереи на главной странице. */
type GalleryBlockProps = {
	/** Изображения для сетки или мобильного слайдера. */
	data: GalleryImageType[] | undefined;
	/** Сообщение для состояния отсутствующих данных. */
	error?: string;
};

/** Превью галереи с адаптивным отображением и модальным просмотром. */
export const GalleryBlock: FC<GalleryBlockProps> = ({ data, error }) => {
	const [selectedId, setSelectedId] = useState<number>(1);
	const [isOpen, setOpen] = useState(false);

	const { isMobile } = useBreakpointChange();

	const showImage = (id: number) => {
		setSelectedId(id);
		setOpen(true);
	};

	return (
		<Wrapper>
			<Container $grid $gap={40} $direction="row" $center>
				<Title $color="disabled">Галерея</Title>

				{data?.length ? (
					<>
						{!isMobile ? (
							<Grid $gap={20} $direction="row">
								{data.map((image, idx) => (
									<GalleryImage
										key={image.alt}
										onClick={() => showImage(idx)}
									>
										<FetchedImage
											src={`${prefixImages}${image.url}`}
											alt={image.alt}
										/>
									</GalleryImage>
								))}
							</Grid>
						) : (
							<Swiper
								modules={[Mousewheel, Autoplay]}
								spaceBetween={20}
								slidesPerView="auto"
								grabCursor={true}
								speed={700}
								autoplay={{
									pauseOnMouseEnter: true,
									delay: 4000,
								}}
								loop={true}
							>
								{data.map((image, idx) => (
									<SwiperSlide key={image.alt}>
										<GalleryImage
											onClick={() => showImage(idx)}
										>
											<FetchedImage
												src={`${prefixImages}${image.url}`}
												alt={image.alt}
											/>
										</GalleryImage>
									</SwiperSlide>
								))}
							</Swiper>
						)}

						<Link to="/gallery">
							<ButtonUI $brown>Перейти в галерию</ButtonUI>
						</Link>
					</>
				) : (
					<ErrorMessage message={error} />
				)}
			</Container>

			<Suspense key="Gallery" fallback={<PageLoader />}>
				<ModalGallery
					show={isOpen}
					onClose={() => setOpen((prev) => !prev)}
					gallery={data || []}
					currentId={selectedId}
				/>
			</Suspense>
		</Wrapper>
	);
};

export default GalleryBlock;
