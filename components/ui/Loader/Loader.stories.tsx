import type { Meta, StoryObj } from '@storybook/react-vite';

import { Loader } from './';

const meta: Meta<typeof Loader> = {
	title: 'Feedback/Loader',
	component: Loader,
	tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Loader>;

export const Loading: Story = {
	args: { loading: true },
};

export const Hidden: Story = {
	args: { loading: false },
};
