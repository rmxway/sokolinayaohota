import { fireEvent, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { customRender } from '@/services/test-utils';
import { InputUI } from './index';

describe('InputUI', () => {
	it('рендерится с name и placeholder', () => {
		customRender(
			<InputUI
				name="test"
				placeholder="Введите текст"
				value=""
				onChange={() => {}}
			/>,
		);
		const input = screen.getByPlaceholderText('Введите текст');
		expect(input).toBeInTheDocument();
		expect(input).toHaveAttribute('name', 'test');
	});

	it('отображает иконку когда передан icon prop', () => {
		customRender(
			<InputUI
				name="phone"
				icon="phone"
				placeholder="Телефон"
				value=""
				onChange={() => {}}
			/>,
		);
		const input = screen.getByPlaceholderText('Телефон');
		expect(input).toBeInTheDocument();
	});

	it('не отображает иконку когда icon не передан', () => {
		customRender(
			<InputUI
				name="name"
				placeholder="Имя"
				value=""
				onChange={() => {}}
			/>,
		);
		const input = screen.getByPlaceholderText('Имя');
		expect(input).toBeInTheDocument();
	});

	it('отображает ошибку когда передан error prop', () => {
		customRender(
			<InputUI
				name="test"
				error={{ message: 'Обязательное поле', type: 'required' }}
				placeholder="Тест"
				value=""
				onChange={() => {}}
			/>,
		);
		expect(screen.getByText('Обязательное поле')).toBeInTheDocument();
	});

	it('не отображает ошибку когда error не передан', () => {
		customRender(
			<InputUI
				name="test"
				placeholder="Тест"
				value=""
				onChange={() => {}}
			/>,
		);
		expect(screen.queryByText('Обязательное поле')).not.toBeInTheDocument();
	});

	it('вызывает onChange при изменении значения', async () => {
		const handleChange = vi.fn();
		const user = userEvent.setup();
		customRender(
			<InputUI
				name="test"
				value=""
				onChange={handleChange}
				placeholder="Тест"
			/>,
		);

		const input = screen.getByPlaceholderText('Тест');
		await user.type(input, 'новое значение');
		expect(handleChange).toHaveBeenCalled();
	});

	it('вызывает onBlur при потере фокуса', async () => {
		const handleBlur = vi.fn();
		const user = userEvent.setup();
		customRender(
			<InputUI
				name="test"
				value=""
				onChange={() => {}}
				onBlur={handleBlur}
				placeholder="Тест"
			/>,
		);

		const input = screen.getByPlaceholderText('Тест');
		await user.click(input);
		await user.tab();
		expect(handleBlur).toHaveBeenCalled();
	});

	it('disabled когда передан disabled prop', () => {
		customRender(
			<InputUI
				name="test"
				disabled
				placeholder="Отключено"
				value=""
				onChange={() => {}}
			/>,
		);
		expect(screen.getByPlaceholderText('Отключено')).toBeDisabled();
	});

	it('принимает success prop для успешного состояния', () => {
		customRender(
			<InputUI
				name="test"
				success
				placeholder="Успех"
				value=""
				onChange={() => {}}
			/>,
		);
		expect(screen.getByPlaceholderText('Успех')).toBeInTheDocument();
	});

	it('принимает danger prop для состояния ошибки', () => {
		customRender(
			<InputUI
				name="test"
				danger
				placeholder="Ошибка"
				value=""
				onChange={() => {}}
			/>,
		);
		expect(screen.getByPlaceholderText('Ошибка')).toBeInTheDocument();
	});

	it('показывает danger состояние когда есть error', () => {
		customRender(
			<InputUI
				name="test"
				error={{ type: 'required', message: 'Ошибка' }}
				placeholder="Тест"
				value=""
				onChange={() => {}}
			/>,
		);
		expect(screen.getByText('Ошибка')).toBeInTheDocument();
	});

	it('принимает value и отображает его', () => {
		customRender(
			<InputUI
				name="test"
				value="тестовое значение"
				placeholder="Тест"
				onChange={() => {}}
			/>,
		);
		const input = screen.getByPlaceholderText('Тест') as HTMLInputElement;
		expect(input.value).toBe('тестовое значение');
	});

	it('принимает type prop', () => {
		customRender(
			<InputUI
				name="email"
				type="email"
				placeholder="Email"
				value=""
				onChange={() => {}}
			/>,
		);
		expect(screen.getByPlaceholderText('Email')).toHaveAttribute(
			'type',
			'email',
		);
	});

	it('форматирует значение по маске телефона', async () => {
		const changedValues: string[] = [];
		const handleChange = vi.fn((event: React.ChangeEvent<HTMLInputElement>) => {
			changedValues.push(event.currentTarget.value);
		});
		const user = userEvent.setup();
		customRender(
			<InputUI
				name="phone"
				mask="+7 (999) 999-99-99"
				defaultValue=""
				onChange={handleChange}
				placeholder="Телефон"
			/>,
		);

		const input = screen.getByPlaceholderText('Телефон');
		await user.type(input, '9991234567');

		expect(input).toHaveValue('+7 (999) 123-45-67');
		expect(changedValues.at(-1)).toBe('+7 (999) 123-45-67');
	});

	it('возвращает placeholder после удаления последней цифры', async () => {
		const user = userEvent.setup();
		customRender(
			<InputUI
				name="phone"
				mask="+7 (999) 999-99-99"
				defaultValue=""
				onChange={() => {}}
				placeholder="Телефон"
			/>,
		);

		const input = screen.getByPlaceholderText('Телефон');
		await user.type(input, '1');
		await user.keyboard('{Backspace}');

		expect(input).toHaveValue('');
		expect(input).toHaveAttribute('placeholder', 'Телефон');
	});

	it('поддерживает буквенно-цифровую произвольную маску', async () => {
		const user = userEvent.setup();
		customRender(
			<InputUI
				name="code"
				mask="aa-999"
				defaultValue=""
				onChange={() => {}}
				placeholder="Код"
			/>,
		);

		const input = screen.getByPlaceholderText('Код');
		await user.type(input, 'ab12bc3');

		expect(input).toHaveValue('ab-123');
	});

	it('позволяет удалить префикс телефона', () => {
		customRender(
			<InputUI
				name="phone"
				mask="+7 (999) 999-99-99"
				defaultValue="+7 (999) 123-45-67"
				onChange={() => {}}
				placeholder="Телефон"
			/>,
		);

		const input = screen.getByPlaceholderText('Телефон') as HTMLInputElement;
		input.focus();
		input.setSelectionRange(0, 2);
		fireEvent.change(input, { target: { value: ' (999) 123-45-67' } });

		expect(input).toHaveValue('');
	});
});
