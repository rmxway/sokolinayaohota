import { CSSProperties, FC } from 'react';

import { Preloader } from '@/components/ui/Preloader';

import { Wrapper } from '../styled';

/**
 * Пропсы компонента PageLoader.
 */
type PageLoaderProps = {
	/**
	 * Режим отображения лоадера.
	 * `page` фиксирует лоадер поверх всей страницы, `block` занимает область
	 * конкретного блока в обычном потоке документа.
	 * @default 'page'
	 */
	variant?: 'page' | 'block';
	/**
	 * Отключить стандартную задержку появления лоадера.
	 */
	noDelay?: boolean;
	/**
	 * Фиксированная высота области лоадера.
	 * Актуальна для режима `block` и поддерживает CSS-значения, например `320px`
	 * или `clamp(240px, 80vw, 420px)`.
	 */
	height?: CSSProperties['height'];
	/**
	 * Минимальная высота области лоадера.
	 * Актуальна для режима `block`; если `height` не задан, используется она.
	 */
	minHeight?: CSSProperties['minHeight'];
};

/**
 * Индикатор загрузки страницы или отдельного блока.
 *
 * В режиме `block` компонент занимает только область fallback для `Suspense`.
 * После загрузки контента `PageLoader` размонтируется вместе со своими
 * размерами, поэтому высота готового блока определяется его собственными
 * стилями.
 */
export const PageLoader: FC<PageLoaderProps> = ({
	variant = 'page',
	noDelay,
	height,
	minHeight,
}) => (
	<Wrapper
		$variant={variant}
		$nodelay={noDelay}
		$height={height}
		$minHeight={minHeight}
		role="status"
		aria-label="Загрузка"
		aria-busy="true"
	>
		<Preloader />
	</Wrapper>
);
export default PageLoader;
