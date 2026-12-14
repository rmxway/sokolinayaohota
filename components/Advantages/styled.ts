import { media } from '@/theme';
import { styled } from 'styled-components';
import { defaultTheme as theme } from '@/theme/defaultTheme';

export const AdvantageItem = styled.div`
	flex-grow: 1;
	flex-basis: 100px;
	margin-top: 20px;

	span {
		display: inline-block;
		width: min-content;
		font-family: ${theme.layout.fonts.header};
		text-transform: uppercase;
		font-size: 22px;
		line-height: 1.2;
		margin-bottom: 10px;
	}

	div {
		font-family: ${theme.layout.fonts.inter};
		font-size: 64px;
		font-weight: 800;
		line-height: 1;
		transition: all 0.2s;

		i {
			font-family: ${theme.layout.fonts.header};
			display: block;
			font-style: normal;
			font-size: 24px;
			line-height: 1;
		}
	}

	${media.lessThan('md')`
		span {
			font-size: 18px;
		}

		div {
			font-size: 52px;

			i {
				font-size: 20px;
			}
		}
	`}

	${media.lessThan('xs')`
		div {
				font-size: 40px;
		}
	`}
`;
