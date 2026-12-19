import type { Meta, StoryObj } from '@storybook/react-vite';

import { ButtonUI } from '@/components/ui/Button';

const meta: Meta<typeof ButtonUI> = {
	title: 'UI/Button',
	component: ButtonUI,
	args: {
		children: 'Button',
		$w100: false,
		$mobile: false,
		$inactive: false,
		$margins: false,
	},
	tags: ['autodocs'],
};

export default meta;

type Button = StoryObj<typeof meta>;

export const Primary: Button = {
	args: {
		$primary: true,
		children: 'Primary',
	},
};

export const Secondary: Button = {
	args: {
		$secondary: true,
		children: 'Secondary',
	},
};

export const Danger: Button = {
	args: {
		$danger: true,
		children: 'Danger',
	},
};

export const Success: Button = {
	args: {
		$success: true,
		children: 'Success',
	},
};

export const Brown: Button = {
	args: {
		$brown: true,
		children: 'Brown',
	},
};

export const ButtonIcon: Button = {
	args: {
		$primary: true,
		$icon: 'heart',
		children: 'Button with icon',
	},
};

export const Disable: Button = {
	args: {
		$primary: true,
		children: 'Click to order',
		disabled: true,
	},
};

export const Mobile: Button = {
	args: {
		$primary: true,
		$mobile: true,
		children: 'Click to order',
	},
};
