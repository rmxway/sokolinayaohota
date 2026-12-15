import { motion } from 'framer-motion';
import { styled, css } from 'styled-components';

import { defaultTheme as theme, media } from '@/theme';

type TitleType = {
	/** keyof theme.colors.solid */
	$color?: keyof typeof theme.colors.solid;
	/** any size, example: 1rem */
	$size?: string;
	$family?: 'inter' | 'header' | 'old';
	$align?: 'left' | 'center' | 'right';
};

/**
 * @param {string} $color keyof theme.colors.solid
 * @param {string} $size any size, example: 1rem
 * @param {string} $family 'inter' | 'header' | 'old'
 * @param {string} $align 'left' | 'center' | 'right'
 */
export const Title = styled(motion.div)<TitleType>`
	${({ theme, $color, $size, $family = 'inter', $align }) => css`
		font-family: ${theme.layout.fonts[$family]};
		font-weight: 700;
		line-height: 1;
		font-size: ${$size || '3rem'};
		color: ${theme.colors.solid[$color || 'brown']};
		text-align: ${$align || 'inherit'};
		margin: 0;

		span {
			display: inline-block;
		}

		${media.lessThan('md')`
			font-size: ${$size || '2rem'};
		`}
	`}
`;

export default Title;
