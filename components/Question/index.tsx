import { FC, useState } from 'react';

import { QuestionType } from '@/types/types';
import { Grid, Title } from '@/components/Layout';

import { Answer, PlusMinus, Wrapper } from './styled';

/** Раскрывающийся элемент FAQ с анимированным ответом. */
export const Question: FC<QuestionType> = ({ answer, question, id }) => {
	const [checked, setChecked] = useState(false);

	return (
		<Wrapper htmlFor={String(id)}>
			<input
				name="questions"
				id={String(id)}
				type="checkbox"
				onChange={() => setChecked((prev) => !prev)}
			/>

			<Grid $direction="column" $gap={20} $justify="space-between">
				<Title>{question}</Title>
				<PlusMinus />
			</Grid>
			<Answer
				animate={{
					height: checked ? 'auto' : 0,
					opacity: checked ? 1 : 0,
					transition: {
						duration: 0.2,
						type: 'spring',
						stiffness: 150,
						damping: 20,
					},
				}}
			>
				{answer}
			</Answer>
		</Wrapper>
	);
};

export default Question;
