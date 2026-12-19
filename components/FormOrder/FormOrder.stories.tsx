import type { Meta, StoryObj } from '@storybook/react-vite';

import { FormOrder } from './';

const meta: Meta<typeof FormOrder> = {
	title: 'Forms/FormOrder',
	component: FormOrder,
	tags: ['autodocs'],
	parameters: {
		layout: 'padded',
	},
};

export default meta;

type Story = StoryObj<typeof FormOrder>;

export const Default: Story = {
	args: {
		name: 'main-order-form',
	},
};

export const WithBackendPlaceholder: Story = {
	args: {
		name: 'footer-order-form',
		fetchUrl: '/api/order',
	},
};
