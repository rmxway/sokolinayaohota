import { memo, useState } from 'react';

import { Grid } from '@/components/Layout';
import { ButtonUI, InputUI } from '@/components/ui';
import { SelectUI } from '@/components/ui/Select';
import { regexpFilterNumber } from '@/services/regexp';
import { fadeInOut } from '@/theme/styles/motionAnimations';

import { FinalText, FormStyled } from './styled';
import { validationSchema } from './validationSchema';
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { getTodayDate } from '@/services/getTodayDate';

/** Настройки формы бронирования конкретного зала. */
type FormOrderProps = {
	/** URL будущего backend-обработчика формы. */
	fetchUrl?: string;
	/** Название зала, которое будет добавлено в отправляемые данные. */
	name: string;
};

/** Поля формы бронирования зала. */
export interface FormHall {
	name: string;
	phone: string;
	email?: string;
	event: string;
	date: string;
	countPeople: string;
}

/** Данные формы бронирования вместе с выбранным залом. */
export interface DataHall extends FormHall {
	hall: string;
}

/** Форма бронирования зала с выбором события, даты и количества гостей. */
export const FormOrderHall = memo(
	({ fetchUrl, name }: FormOrderProps) => {
		const methods = useForm<FormHall>({
			resolver: yupResolver(validationSchema),
			mode: 'all',
		});
		const {
			register,
			handleSubmit,
			formState: { errors, isSubmitSuccessful, isSubmitting, isValid },
		} = methods;
		const [error, setError] = useState('');
		const minDate = getTodayDate();

		const onSubmit: SubmitHandler<FormHall> = async (data) => {
			const { phone } = data;

			const newData: DataHall = {
				...data,
				phone: phone.replace(regexpFilterNumber, ''),
				hall: name,
			};

			try {
				// Временная заглушка до появления backend. Здесь будет fetch.
				console.log('FormOrderHall data:', newData);
				void fetchUrl;
			} catch (e) {
				setError((e as Error).message);
			}
		};

		return (
			<FormProvider {...methods}>
				<FormStyled
					onSubmit={handleSubmit(onSubmit)}
					$fetching={isSubmitting}
					name={name}
				>
					<Grid
						$direction="row"
						$gap={30}
						variants={fadeInOut}
						animate={isSubmitSuccessful ? 'start' : 'end'}
					>
						<InputUI
							type="text"
							placeholder="Имя *"
							{...register('name')}
							error={errors.name}
						/>
						<InputUI
							type="tel"
							mask="+7 (999) 999-99-99"
							placeholder="Телефон *"
							{...register('phone')}
							error={errors.phone}
						/>
						<InputUI
							type="text"
							placeholder="Электронная почта"
							{...register('email')}
							error={errors.email}
						/>
						<SelectUI
							type="text"
							name="event"
							values={['Свадьба', 'День рождения', 'Вечеринка']}
							placeholder="Событие *"
							error={errors.event}
						/>
						<InputUI
							type="date"
							min={minDate}
							placeholder="Дата *"
							{...register('date')}
							error={errors.date}
						/>
						<InputUI
							type="number"
							placeholder="Кол-во гостей *"
							{...register('countPeople')}
							error={errors.countPeople}
						/>
					</Grid>
					{!isSubmitSuccessful ? (
						<>
							<br />
							<p>* Обязательное поле</p>
							<ButtonUI
								$primary
								$w100
								$icon="arrow"
								type="submit"
								disabled={!isValid || isSubmitting}
							>
								Отправить
							</ButtonUI>
						</>
					) : (
						<FinalText
							variants={fadeInOut}
							initial="start"
							animate={isSubmitSuccessful ? 'end' : 'start'}
							$valid={!!error}
						>
							{error || <>Тестовый заказ принят.</>}
						</FinalText>
					)}
				</FormStyled>
			</FormProvider>
		);
	},
	(prev, next) => prev.name == next.name,
);

export default FormOrderHall;
