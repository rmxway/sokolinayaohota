import { ImageStyled } from './styled';

type ImageBackgroundType = {
	image: string;
	position?: string;
};

/**
 *
 * @description Добавляет фоновое изображение с position absolute, background-size cover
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
