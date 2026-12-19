import type { Meta, StoryObj } from '@storybook/react-vite';

import { FormOrderHall } from './';

const meta: Meta<typeof FormOrderHall> = {
	title: 'Forms/FormOrderHall',
	component: FormOrderHall,
	tags: ['autodocs'],
	parameters: {
		layout: 'padded',
	},
};

export default meta;

type Story = StoryObj<typeof FormOrderHall>;

export const Default: Story = {
	args: {
		name: 'Большой зал',
	},
};

export const WithBackendPlaceholder: Story = {
	args: {
		name: 'Малый зал',
		fetchUrl: '/api/hall-order',
	},
};
