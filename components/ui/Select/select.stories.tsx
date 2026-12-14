import type { Meta, StoryObj } from '@storybook/react-vite';
import { SelectUI } from '@/components/ui/Select';
import { FormProvider, useForm } from 'react-hook-form';
import { FormHall } from '@/components/FormOrderHall';

const meta: Meta<typeof SelectUI> = {
	title: 'Select',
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
