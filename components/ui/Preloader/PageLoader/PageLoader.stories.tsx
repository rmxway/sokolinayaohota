import type { Meta, StoryObj } from '@storybook/react-vite';

import { PageLoader } from './';

const meta: Meta<typeof PageLoader> = {
	title: 'Feedback/PageLoader',
	component: PageLoader,
	tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof PageLoader>;

export const Default: Story = {
	parameters: { layout: 'fullscreen' },
};

export const Block: Story = {
	args: { variant: 'block', minHeight: '320px', noDelay: true },
};
