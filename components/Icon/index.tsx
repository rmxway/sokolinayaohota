import { ElementType, FC } from 'react';

import icofont from '@/src/assets/fonts/icofont/icofont.json';
import { defaultTheme as theme } from '@/theme';

interface IconType {
	/** Select tag of component */
	as?: ElementType;
	/** Разрешает pointer events для иконки, используемой как интерактивный элемент. */
	active?: boolean;
	/** Select icon */
	icon: keyof typeof icofont;
	/** Select color */
	color?: keyof typeof theme.colors.solid;
	/** Size icon in pixels */
	size?: number;
	/** Дополнительный CSS-класс. */
	className?: string;
}

/** Отображает иконку из зарегистрированного Icofont-шрифта. */
const Icon: FC<IconType> = ({
	as: Tag = 'i',
	active,
	icon,
	color,
	size,
	className,
}) => (
	<Tag
		className={`icofont icofont-${icon} ${className}`}
		style={{
			pointerEvents: active ? 'all' : 'none',
			fontSize: size,
			color: color ? theme.colors.solid[color] : undefined,
		}}
	/>
);
export { Icon };
export default Icon;
