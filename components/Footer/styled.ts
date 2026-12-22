import { styled } from 'styled-components';

import { LogoText } from '@/components/Header/Logo/styled';
import { Container, Flexbox } from '@/components/Layout';
import { defaultTheme as theme, media } from '@/theme';

export const Wrapper = styled.div`
	flex-grow: 1;
	position: relative;
	width: 100%;
	padding: 120px 0 30px;
	background-image: ${theme.colors.gradients.black()};
	background-color: ${theme.colors.solid.secondary};
	overflow: hidden;

	color: white;
	font-size: 1.25rem;
	text-align: left;

	${LogoText} {
		color: ${theme.colors.solid.primary};
	}

	${Flexbox} {
		width: 100%;
		flex-wrap: wrap;
		margin: 0 auto;
	}

	.info-grid {
		grid-template-columns: 1fr;
		grid-auto-flow: row;
		justify-content: center;
		text-align: center;
		max-width: 1000px;
	}

	${media.lessThan('md')`
		padding: 80px 0 30px;
		.info-grid {
			grid-template-columns: 1fr;
			grid-auto-flow: row;
		}
		
		${Container} {
			gap: 20px;
		}}
	`}
`;

export const InfoBlock = styled.div`
	text-align: left;
	margin: 12px 0;
	flex-basis: 50%;

	& > div {
		display: inline-grid;
		grid-auto-flow: column;
		grid-template-columns: 24px 1fr;
		gap: 12px;
		align-items: start;
		color: #fff;
		font-family: ${theme.layout.fonts.header};
		font-size: 24px;
		line-height: 1.2;
		margin-bottom: 8px;
	}

	& > span,
	a {
		color: ${theme.colors.solid.primary};
		font-size: 20px;
		font-weight: 600;
		line-height: 1.5;
		display: block;
	}

	${media.lessThan('md')`
		& > div {
			font-size: 22px;
			line-height: 1.2;
		}

		& > span, a {
			font-size: 18px;
		};
	`}

	${media.lessThan('xs')`
		flex-basis: 100%;
		text-align: center;
	`}
`;

export const Copyright = styled.div`
	font-size: 18px;
	text-align: center;
	color: ${theme.colors.gray.$1}55;

	${media.lessThan('md')`
		font-size: 1rem;
	`}
`;

export const MapWrapper = styled.div`
	position: relative;
	width: fit-content;
	max-width: 100%;
	height: auto;
	overflow: hidden;
	margin: 20px auto 0;
	border-radius: ${theme.radius.block};

	img {
		display: block;
		width: 1000px;

		margin-left: 50%;
		transform: translate(-50%, 0%);
		pointer-events: none;
	}

	${media.lessThan('md')`
		img {
			width: auto;
			height: 400px;
		}
	`}

	${media.lessThan('xs')`
		img {
			height: 450px;
		}
	`}
`;

export default Wrapper;
