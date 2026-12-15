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

	color: white;
	font-size: 1.25rem;
	text-align: left;

	${LogoText} {
		color: ${theme.colors.solid.primary};
	}

	.info-grid {
		grid-template-columns: 380px 1fr;
		gap: 20px;
		align-items: center;
	}

	${media.lessThan('md')`
		padding: 80px 0 30px;
		.info-grid {
			grid-template-columns: 1fr;
			grid-auto-flow: row;
		}

		${Flexbox} {
			align-items: center;
		}
		
		${Container} {
			gap: 20px;
		}}
	`}
`;

export const InfoBlock = styled.div`
	text-align: left;
	margin: 12px;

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
		text-align: center;

		& > div {
			font-size: 22px;
			line-height: 1.2;
		}

		& > span, a {
			font-size: 18px;
		};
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
	height: 480px;
	width: 100%;
	margin: 20px 0;

	iframe {
		height: 100%;
		width: 100%;
		filter: grayscale(1);
	}

	${media.lessThan('md')`
		height: 350px;
	`}
`;

export const Map = styled.img`
	object-fit: cover;
	object-position: center;
	border-radius: ${theme.radius.block};
	box-shadow:
		${theme.layout.shadow.basic}, ${theme.layout.shadow.big},
		${theme.layout.shadow.big};
`;

export default Wrapper;
