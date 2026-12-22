import { FC, ReactNode } from 'react';

import { Icon } from '@/components/Icon';

import { Message, WrapperErrorMessage } from './styled';

/** Параметры сообщения об ошибке. */
type ErrorMessageProps = {
	/** Текст ошибки для пользователя. */
	message?: string;
	/** Убирает декоративный фон и тень. */
	flat?: boolean;
	/** Дополнительное действие, например кнопка повтора. */
	action?: ReactNode;
};

/** Показывает понятное пользователю состояние ошибки. */
export const ErrorMessage: FC<ErrorMessageProps> = ({
	message,
	flat,
	action,
}) => (
	<WrapperErrorMessage $flat={flat}>
		<Message>
			<Icon icon="time" as="div" />
			<br />
			<p>{message || 'Что то пошло не так'}</p>
			<div>Уже работаем над ошибкой</div>
			{action}
		</Message>
	</WrapperErrorMessage>
);
export default ErrorMessage;
