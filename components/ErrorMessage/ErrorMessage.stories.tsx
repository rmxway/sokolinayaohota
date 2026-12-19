import type { Meta, StoryObj } from '@storybook/react-vite';

import { ErrorMessage } from './';

const meta: Meta<typeof ErrorMessage> = {
	title: 'Feedback/ErrorMessage',
	component: ErrorMessage,
	tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof ErrorMessage>;

export const Default: Story = {};

export const CustomMessage: Story = {
	args: {
		message: 'Не удалось загрузить фотографии. Попробуйте обновить страницу.',
	},
};

export const Flat: Story = {
	args: {
		message: 'Данные временно недоступны',
		flat: true,
	},
};
