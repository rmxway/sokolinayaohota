import type { Meta, StoryObj } from '@storybook/react-vite';
import { SelectUI } from '@/components/ui/Select';
import { FormProvider, useForm } from 'react-hook-form';
import { FormHall } from '@/components/FormOrderHall';
import { expect, userEvent, within } from '@storybook/test';

const meta: Meta<typeof SelectUI> = {
	title: 'UI/Select',
	component: SelectUI,
	args: {
		name: 'default',
		values: ['Moscow', 'St. Petersburg', 'Voronezh'],
	},
	tags: ['autodocs'],
};

export default meta;

type Select = StoryObj<typeof SelectUI>;

export const Default: Select = {
	args: {
		placeholder: 'Placeholder',
	},
	decorators: [
		(Story) => (
			<div style={{ height: '150px' }}>
				<Story />
			</div>
		),
	],
	render: () => (
		<FormProvider {...useForm<FormHall>()}>
			<SelectUI
				type="text"
				name="event"
				values={['Свадьба', 'День рождения', 'Вечеринка']}
				placeholder="Событие *"
			/>
		</FormProvider>
	),
};

export const Opened: Select = {
	args: {
		placeholder: 'Событие *',
	},
	decorators: [
		(Story) => (
			<div style={{ height: '220px' }}>
				<Story />
			</div>
		),
	],
	render: (args) => (
		<FormProvider {...useForm<FormHall>()}>
			<SelectUI
				{...args}
				type="text"
				name="event"
				values={['Свадьба', 'День рождения', 'Вечеринка']}
			/>
		</FormProvider>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await userEvent.click(canvas.getByTestId('select-toggle-button'));
		await expect(
			canvas.getByRole('button', { name: 'Свадьба' }),
		).toBeVisible();
	},
};

export const Error: Select = {
	args: {
		name: 'event-error',
		placeholder: 'Событие *',
		error: { type: 'required', message: 'Выберите событие' },
	},
	render: (args) => (
		<FormProvider {...useForm<FormHall>()}>
			<SelectUI
				{...args}
				type="text"
				name="event-error"
				values={['Свадьба', 'День рождения', 'Вечеринка']}
			/>
		</FormProvider>
	),
};
