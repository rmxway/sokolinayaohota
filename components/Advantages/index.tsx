import { FC } from 'react';
import { Flexbox } from '@/components/Layout';
import { AdvantageItem } from './styled';
import { Advantage } from '@/types/types';

interface AdvantagesProps {
	items: Advantage[];
}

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
