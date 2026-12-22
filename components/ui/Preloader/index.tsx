import { FC } from 'react';

import { Ellipsis } from './styled';

interface PreloaderProps {
	/** Использовать светлый цвет точек на тёмном фоне. */
	light?: boolean;
}

/** Анимированный индикатор из четырёх точек. */
export const Preloader: FC<PreloaderProps> = ({ light }) => (
	<Ellipsis $light={light}>
		<div />
		<div />
		<div />
		<div />
	</Ellipsis>
);

export default Preloader;
