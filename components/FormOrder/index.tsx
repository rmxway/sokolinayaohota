// import { Formik } from 'formik';
import { FC, useState } from 'react';

import { Grid } from '@/components/Layout';
import { ButtonUI, InputUI } from '@/components/ui';
import { regexpFilterNumber } from '@/services/regexp';
import { fadeInOut } from '@/theme/styles/motionAnimations';

import { FinalText, FormStyled } from './styled';
import { validationSchema } from './validationSchema';
import { SubmitHandler, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

type FormOrderProps = {
	fetchUrl?: string;
	name: string;
};

export interface FormData {
	name: string;
	phone: string;
	email?: string;
}

export const FormOrder: FC<FormOrderProps> = ({ fetchUrl, name }) => {
	const {
		register,
		handleSubmit,
		formState: { isSubmitting, isValid, isSubmitSuccessful, errors },
	} = useForm<FormData>({
		resolver: yupResolver(validationSchema),
		mode: 'all',
	});
	const [error, setError] = useState('');

	const onSubmit: SubmitHandler<FormData> = async (data) => {
		const { phone } = data;

		const newData: FormData = {
			...data,
			phone: phone.replace(regexpFilterNumber, ''),
		};

		try {
			if (fetchUrl) {
				const resp = await fetch(fetchUrl, {
					method: 'POST',
					headers: {
						'Content-Type': 'application/json',
					},
					body: JSON.stringify(newData),
				});

				if (!resp.ok) {
					throw new Error('Данные не были отправлены');
				}
			}
		} catch (e) {
			setError((e as Error).message);
		}
	};

	return (
		<FormStyled
			onSubmit={handleSubmit(onSubmit)}
			$fetching={isSubmitting}
			name={name}
		>
			<Grid
				$direction="row"
				$justify="stretch"
				$gap={30}
				variants={fadeInOut}
				initial="start"
				animate={isSubmitSuccessful ? 'start' : 'end'}
				exit="start"
				key="Flex"
			>
				<InputUI
					type="text"
					error={errors.name}
					placeholder="Имя *"
					{...register('name')}
				/>
				<InputUI
					type="tel"
					error={errors.phone}
					mask="+7 (999) 999-99-99"
					placeholder="Телефон *"
					{...register('phone')}
				/>
				<InputUI
					type="email"
					error={errors.email}
					placeholder="Электронная почта"
					{...register('email')}
				/>
				<ButtonUI
					$primary
					type="submit"
					disabled={!isValid}
					$w100
					$icon="arrow"
				>
					Отправить
				</ButtonUI>
			</Grid>

			<FinalText
				variants={fadeInOut}
				initial="start"
				animate={isSubmitSuccessful ? 'end' : 'start'}
				$valid={!error}
			>
				{error || (
					<>
						Спасибо!
						<br />
						Тестовый запрос <br />
						был сформирован.
					</>
				)}
			</FinalText>
		</FormStyled>
	);
};

export default FormOrder;
