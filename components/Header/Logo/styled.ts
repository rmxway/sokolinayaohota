import { styled } from 'styled-components';

import { defaultTheme as theme, media } from '@/theme';
import { Link } from 'react-router';

export const LogoWrapper = styled(Link)`
	position: relative;

	img {
		width: 64px;
		height: auto;
	}

	${media.lessThan('lg')`
		img {
			width: 50px;
		}
	`}
`;

export const LogoText = styled.div`
	display: flex;
	flex-direction: column;
	text-align: left;
	color: ${theme.colors.solid.white};
	font-family: ${theme.layout.fonts.old};
	font-size: 20px;

	& > span {
		margin-top: 8px;
		font-family: ${theme.layout.fonts.header};
		font-size: 18px;
	}

	${media.lessThan('lg')`
		font-size: 17px;

		& > span {
			font-size: 16px;
			margin-top: 4px;
		}
	`}
`;
