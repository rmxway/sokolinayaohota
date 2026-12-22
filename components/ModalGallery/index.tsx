import { FC } from 'react';

import { GalleryImageType } from '@/types/types';
import { ErrorMessage } from '@/components/ErrorMessage';
import { Modal } from '@/components/Modal';
import { Slider } from '@/components/Slider';

/** Параметры модальной галереи изображений. */
interface ModalGalleryProps {
	/** Индекс изображения, которое нужно показать первым. */
	currentId: number;
	/** Управляет видимостью модального окна. */
	show: boolean;
	/** Изображения для слайдера. */
	gallery: GalleryImageType[];
	/** Закрывает модальную галерею. */
	onClose: () => void;
}

/** Показывает галерею изображений в модальном окне. */
export const ModalGallery: FC<ModalGalleryProps> = ({
	currentId,
	show,
	gallery,
	onClose,
}) => (
	<Modal show={show} onClose={onClose} gallery>
		{gallery?.length ? (
			<Slider
				key={currentId}
				initialSlide={currentId}
				images={gallery}
				controls
				isModal
			/>
		) : (
			<ErrorMessage message="Gallery not found" flat />
		)}
	</Modal>
);

export default ModalGallery;
