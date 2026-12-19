import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { customRender } from '@/services/test-utils';
import { FormOrder } from './index';

describe('FormOrder', () => {
	it('рендерится с полями формы', async () => {
		customRender(<FormOrder name="test-form" />);
		await waitFor(() => {
			expect(screen.getByPlaceholderText('Имя *')).toBeInTheDocument();
		});
		expect(screen.getByPlaceholderText('Телефон *')).toBeInTheDocument();
		expect(
			screen.getByPlaceholderText('Электронная почта'),
		).toBeInTheDocument();
		expect(screen.getByText('Отправить')).toBeInTheDocument();
	});

	it('кнопка отправки disabled при невалидных данных', async () => {
		customRender(<FormOrder name="test-form" />);
		const submitButton = screen.getByRole('button', { name: /отправить/i });
		await waitFor(() => {
			expect(submitButton).toBeDisabled();
		});
	});

	it('показывает ошибку валидации для слишком короткого имени', async () => {
		const user = userEvent.setup();
		customRender(<FormOrder name="test-form" />);

		const nameInput = screen.getByPlaceholderText('Имя *');
		await user.type(nameInput, 'Аб');
		await user.tab();

		await waitFor(() => {
			expect(screen.getByText('Очень короткое имя')).toBeInTheDocument();
		});
	});

	it('показывает ошибку валидации для имени с цифрами', async () => {
		const user = userEvent.setup();
		customRender(<FormOrder name="test-form" />);

		const nameInput = screen.getByPlaceholderText('Имя *');
		await user.type(nameInput, 'Иван123');
		await user.tab();

		await waitFor(() => {
			expect(screen.getByText('Имя должно быть корректным')).toBeInTheDocument();
		});
	});

	it('показывает ошибку валидации для телефона при пустом поле', async () => {
		const user = userEvent.setup();
		customRender(<FormOrder name="test-form" />);

		const phoneInput = screen.getByPlaceholderText('Телефон *');
		await user.click(phoneInput);
		await user.tab();

		await waitFor(() => {
			expect(
				screen.getByText('Обязательно для заполнения'),
			).toBeInTheDocument();
		});
	});

	// Формат телефона дополнительно проверяется в validationSchema.test.ts.

	it('показывает ошибку валидации для неправильного email', async () => {
		const user = userEvent.setup();
		customRender(<FormOrder name="test-form" />);

		const emailInput = screen.getByPlaceholderText('Электронная почта');
		await user.type(emailInput, 'неправильный-email');
		await user.tab();

		await waitFor(() => {
			expect(screen.getByText('Email должен быть корректным')).toBeInTheDocument();
		});
	});

	it('кнопка отправки enabled при валидных данных', async () => {
		const user = userEvent.setup();
		customRender(<FormOrder name="test-form" />);

		await user.type(screen.getByPlaceholderText('Имя *'), 'Иван');
		await user.type(screen.getByPlaceholderText('Телефон *'), '1234567890');
		await user.type(
			screen.getByPlaceholderText('Электронная почта'),
			'test@example.com',
		);

		await waitFor(() => {
			const submitButton = screen.getByRole('button', {
				name: /отправить/i,
			});
			expect(submitButton).not.toBeDisabled();
		});
	});

	it('показывает сообщение об успехе после отправки без сетевого запроса', async () => {
		const user = userEvent.setup();

		customRender(<FormOrder name="test-form" fetchUrl="/api/test" />);

		await user.type(screen.getByPlaceholderText('Имя *'), 'Иван');
		await user.type(screen.getByPlaceholderText('Телефон *'), '1234567890');
		await user.type(
			screen.getByPlaceholderText('Электронная почта'),
			'test@example.com',
		);

		const submitButton = screen.getByRole('button', { name: /отправить/i });
		await user.click(submitButton);

		await waitFor(() => {
			expect(screen.getByText(/спасибо/i)).toBeInTheDocument();
		});
	});
});
