import { FC, PropsWithChildren } from 'react';
import { HallType } from '@/types/types';
import { Icon } from '@/components/Icon';
import { Title } from '@/components/Layout';
import { Slider } from '@/components/Slider';

import {
	BlockContent,
	HallAdvantages,
	HallsPageWrapper,
	PhoneBlock,
	RightBlock,
} from './styled';
import { Advantages } from '@/components/Advantages';

/** Страница выбранного банкетного зала с описанием, галереей и формой заказа. */
export const HallsPage: FC<PropsWithChildren<HallType>> = ({
	advantages,
	pluses,
	description,
	name,
	images,
	children,
}) => (
	<HallsPageWrapper $gap={40} $w100>
		<BlockContent>
			<Title as="h1">{name}</Title>
			<br />
			{description && description.map((info) => <p key={info}>{info}</p>)}

			<Advantages items={advantages} />
			<br />

			{images && (
				<Slider
					key={name}
					images={images}
					countThumbsPerView={5}
					controls
					thumbs
				/>
			)}

			{children}
		</BlockContent>
		<RightBlock>
			<HallAdvantages>
				<Icon icon="star" />
				<Title $size="24px" as="div" $family="header">
					Преимущества зала
				</Title>
				<br />
				{pluses.length ? (
					<ul>
						{pluses.map((plus) => (
							<li key={plus}>
								<Icon icon="success" size={16} />
								{plus}
							</li>
						))}
					</ul>
				) : null}
			</HallAdvantages>
			<PhoneBlock>
				<Icon icon="phone" />
				<div>Остались вопросы ?</div>
				<p>Звоните с 10 до 22</p>
				<a href="tel:+74992693833">+7 (499) 269-38-33</a>
			</PhoneBlock>
		</RightBlock>
	</HallsPageWrapper>
);
