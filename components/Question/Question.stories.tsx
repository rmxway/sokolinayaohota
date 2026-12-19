import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from '@storybook/test';

import { Question } from './';

const meta: Meta<typeof Question> = {
	title: 'Content/Question',
	component: Question,
	tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Question>;

export const Closed: Story = {
	args: {
		id: 1,
		question: 'Можно ли приехать на площадку заранее?',
		answer: 'Да, дату и время можно согласовать с менеджером.',
	},
};

export const OpenedAfterClick: Story = {
	args: Closed.args,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await userEvent.click(
			canvas.getByText('Можно ли приехать на площадку заранее?'),
		);
		await expect(
			canvas.getByText(
				'Да, дату и время можно согласовать с менеджером.',
			),
		).toBeVisible();
	},
};

export const LongContent: Story = {
	args: {
		id: 2,
		question:
			'Что входит в стоимость аренды площадки и какие дополнительные услуги доступны?',
		answer: 'В стоимость входит аренда зала, базовая мебель и помощь координатора. Дополнительные услуги, меню и оформление обсуждаются индивидуально.',
	},
};
