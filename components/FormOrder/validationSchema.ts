import * as Yup from 'yup';

import { regexpNumber, regexpWords, regexpEmail } from '@/services/regexp';

export const validationSchema = Yup.object().shape({
	name: Yup.string()
		.required('Обязательно для заполнения')
		.min(4, 'Очень короткое имя')
		.max(25, 'Должно быть не больше 25 символов')
		.matches(regexpWords, {
			message: 'Имя должно быть корректным',
			excludeEmptyString: true,
		}),
	phone: Yup.string()
		.required('Обязательно для заполнения')
		.matches(regexpNumber, {
			message: 'Неправильный номер телефона',
			excludeEmptyString: true,
		})
		.trim(),
	email: Yup.string().trim().matches(regexpEmail, {
		message: 'Email должен быть корректным',
		excludeEmptyString: true,
	}),
});

export default validationSchema;
