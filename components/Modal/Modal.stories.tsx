import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { ButtonUI } from '@/components/ui';

import { Modal, ModalProps } from './';
import Slider from '../Slider';

import { galleryImages } from '@/mock';
import FormOrder from '../FormOrder';

const meta: Meta<typeof Modal> = {
	title: 'Overlay/Modal',
	component: Modal,
	tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Modal>;

const ModalDemo = (props: Omit<ModalProps, 'show' | 'onClose'>) => {
	const [show, setShow] = useState(true);

	return (
		<>
			<ButtonUI $primary onClick={() => setShow(true)}>
				Открыть модалку
			</ButtonUI>
			<Modal {...props} show={show} onClose={() => setShow(false)} />
		</>
	);
};

export const Default: Story = {
	render: (args) => <ModalDemo {...args} />,
	args: {
		header: 'Оформление заказа',
		children: (
			<>
				<FormOrder name="test" />
			</>
		),
	},
};

export const Fullscreen: Story = {
	render: (args) => <ModalDemo {...args} />,
	args: {
		header: 'Заголовок',
		fullscreen: true,
		children: <p>Полноэкранное содержимое.</p>,
	},
};

export const Gallery: Story = {
	render: (args) => <ModalDemo {...args} />,
	args: {
		gallery: true,
		children: (
			<Slider
				initialSlide={0}
				images={galleryImages.slice(3, 11)}
				controls
				isModal
			/>
		),
	},
};
