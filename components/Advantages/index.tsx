import { FC } from 'react';
import { Flexbox } from '@/components/Layout';
import { AdvantageItem } from './styled';
import { Advantage } from '@/types/types';

/** Список числовых преимуществ для отображения в карточках. */
interface AdvantagesProps {
	/** Данные преимуществ для отображения. */
	items: Advantage[];
}

/** Отображает показатели зала: вместимость, площадь и другие преимущества. */
export const Advantages: FC<AdvantagesProps> = ({ items }) => {
	return (
		<Flexbox>
			{items.map((item) => (
				<AdvantageItem key={item.title}>
					<span>{item.title}</span>
					<div>
						{item.count}
						{item.measure && <i>{item.measure}</i>}
					</div>
				</AdvantageItem>
			))}
		</Flexbox>
	);
};
