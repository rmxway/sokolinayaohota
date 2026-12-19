import type { Meta, StoryObj } from '@storybook/react-vite';

import { InputUI } from '@/components/ui/Input';

type Input = StoryObj<typeof InputUI>;

const meta: Meta<typeof InputUI> = {
	title: 'UI/Input',
	component: InputUI,
	args: {
		name: 'default',
	},
	tags: ['autodocs'],
};

export default meta;

export const Default: Input = {
	args: {
		placeholder: 'Placeholder',
	},
};

export const Simple: Input = {
	args: {
		...Default.args,
		name: 'simple',
		value: 'John Smith',
	},
};

export const Success: Input = {
	args: {
		...Simple.args,
		name: 'success',
		success: true,
		icon: 'success',
	},
};

export const DangerWithError: Input = {
	args: {
		...Simple.args,
		name: 'danger',
		danger: true,
		error: {
			type: 'required',
			message: 'Something went wrong',
		},
		icon: 'error',
	},
};

export const WithIconDisabled: Input = {
	args: {
		...Simple.args,
		name: 'disabled',
		icon: 'secure',
		disabled: true,
	},
};

export const PhoneMask: Input = {
	args: {
		name: 'phone',
		placeholder: '+7 (___) ___-__-__',
		mask: '+7 (999) 999-99-99',
		type: 'tel',
	},
};
