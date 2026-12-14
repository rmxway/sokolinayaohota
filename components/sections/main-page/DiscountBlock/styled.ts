import { styled } from 'styled-components';

import { FormStyled } from '@/components/FormOrder/styled';
import { Container, Grid, Title } from '@/components/Layout';
import { defaultTheme as theme } from '@/theme';
import { media } from '@/theme/media';
import { desaturate } from 'polished';

export const Wrapper = styled.div`
	position: relative;
	width: 100%;
	display: flex;
	flex-direction: column;
	text-align: center;
	padding: 120px 0;
	background-color: ${theme.colors.solid.brown}22;

	&:after {
		content: '';
		position: absolute;
		inset: 0;
		background-color: ${desaturate(0.5, theme.colors.solid.brown)}99;
		backdrop-filter: blur(8px);
		z-index: -1;
	}

	${Container} {
		grid-template-columns: 1fr 500px;
	}

	${Title} {
		font-size: 64px;
		letter-spacing: 1px;
		line-height: 1;

		div {
			display: block;
			text-transform: uppercase;
			font-size: 0.8em;
			color: ${theme.colors.solid.primary};
			margin: 30px 0;
		}
	}

	${FormStyled} {
		max-width: 400px;
	}

	${media.lessThan('lg')`
		${Container} {
			grid-template-columns: 1fr 300px;
		}

		${Grid} {
			grid-template-columns: 1fr;
		}

		${Title} {
			span {
				font-size: 1.8rem;
				letter-spacing: 0.5px;
			}
		}

		${FormStyled} {
			max-width: 320px;
		}
	`}

	${media.lessThan('md')`
		padding: 80px 0;

		${Container} {
			grid-template-columns: 1fr;
			grid-auto-flow: row;
			gap: 30px;
		}

		${Title} {
			font-size: 36px;

			div {
				font-size: 1em;
				margin: 20px 0;
			}
		}
	`}
`;

export const Discount = styled.div`
	display: flex;
	justify-content: center;
	align-items: center;
	width: 130px;
	height: 130px;
	border-radius: 200px;
	margin: auto;
	background-image: ${theme.colors.gradients.golden()};

	& > div {
		font-size: 48px;
		font-weight: 800;
		font-family: ${theme.layout.fonts.inter};
		color: ${theme.colors.solid.brown};
	}

	${media.lessThan('md')`
		width: 110px;
		height: 110px;

		& > div {
			font-size: 40px;
		}
	`}
`;

export default Wrapper;
