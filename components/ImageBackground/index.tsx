import { ImageStyled } from './styled';

type ImageBackgroundType = {
	/** Путь к изображению фона. */
	image: string;
	/** Позиция background-изображения. */
	position?: string;
};

/**
 *
 * @description Добавляет фоновое изображение с position absolute и background-size cover.
 */
export const ImageBackground = ({
	image,
	position,
	...props
}: ImageBackgroundType) => (
	<ImageStyled
		src={image}
		alt="image background"
		$position={position}
		{...props}
	/>
);
export default ImageBackground;
