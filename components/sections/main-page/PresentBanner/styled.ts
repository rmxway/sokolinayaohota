import { styled } from 'styled-components';

import { Container, Grid } from '@/components/Layout';
import { defaultTheme as theme } from '@/theme';
import { media } from '@/theme/media';

export const Wrapper = styled.div`
	position: relative;
	width: 100%;
	padding: 580px 0 120px;

	${media.lessThan('md')`
		padding: 300px 0 80px;

		${Container} {
			padding: 0;
		}
	`}
`;

export const TextBlock = styled(Grid)`
	padding: 48px 64px;
	justify-items: center;
	grid-template-columns: 1fr;
	background-color: #000a;
	border-radius: ${theme.radius.border};
	color: ${theme.colors.solid.white};
	text-align: center;

	p {
		font-size: 22px;
		padding: 0;
		margin: 0;
		color: ${theme.colors.gray.$5};
	}

	${media.lessThan('md')`
		p {
			font-size: 18px;
		}
	`}

	${media.lessThan('sm')`
		border-radius: 0;
	`}
`;

export const MainText = styled.div`
	font-size: 36px;
	line-height: 1.1;
	text-align: center;

	div {
		font-size: 48px;
		font-family: ${theme.layout.fonts.inter};
		font-weight: 700;
		margin-bottom: 24px;
	}

	${media.lessThan('md')`
		font-size: 24px;

		div {
			font-size: 36px;
			margin-bottom: 16px;
		}
	`}
`;

export default Wrapper;
