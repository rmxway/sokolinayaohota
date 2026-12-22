import { FC } from 'react';

import { Icon } from '@/components/Icon';
import IcofontNames from '@/src/assets/fonts/icofont/icofont.json';

import { Item } from './styled';

type InfoItemProps = {
	/** Иконка контактного пункта. */
	icon: keyof typeof IcofontNames;
	/** Текст или ссылка контактного пункта. */
	children: React.ReactNode;
	/** Добавляет разделительную границу. */
	border?: boolean;
};

/** Отдельный пункт контактной информации. */
export const InfoItem: FC<InfoItemProps> = ({ icon, children, border }) => (
	<Item $border={border || false}>
		<Icon {...{ icon }} />
		<div>{children}</div>
	</Item>
);
export default InfoItem;
