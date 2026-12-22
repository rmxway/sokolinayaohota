import { Component, type ErrorInfo, type ReactNode } from 'react';

import { ErrorMessage } from '@/components/ErrorMessage';
import { ButtonUI } from '@/components/ui';

/** Настройки изолированной обработки ошибок дочернего React-дерева. */
type ErrorBoundaryProps = {
	/** Компоненты, ошибки рендера которых нужно перехватывать. */
	children: ReactNode;
	/** Кастомный fallback вместо стандартного сообщения с повторной загрузкой. */
	fallback?: ReactNode;
	/** Сообщение, которое будет показано в стандартном fallback. */
	message?: string;
};

type ErrorBoundaryState = {
	hasError: boolean;
};

/** Перехватывает ошибки рендера и загрузки lazy-компонентов. */
export class ErrorBoundary extends Component<
	ErrorBoundaryProps,
	ErrorBoundaryState
> {
	state: ErrorBoundaryState = { hasError: false };

	static getDerivedStateFromError(): ErrorBoundaryState {
		return { hasError: true };
	}

	componentDidCatch(error: Error, errorInfo: ErrorInfo) {
		console.error('ErrorBoundary caught an error:', error, errorInfo);
	}

	handleRetry = () => {
		window.location.reload();
	};

	render() {
		if (!this.state.hasError) return this.props.children;

		return (
			this.props.fallback || (
				<ErrorMessage
					message={this.props.message}
					action={
						<ButtonUI
							type="button"
							$primary
							$mobile
							onClick={this.handleRetry}
						>
							Повторить
						</ButtonUI>
					}
				/>
			)
		);
	}
}

export default ErrorBoundary;
