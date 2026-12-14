import { styled } from 'styled-components';

import { defaultTheme as theme } from '@/theme';
import { media } from '@/theme/media';

export const Wrapper = styled.div`
	position: relative;
	width: 100%;
	display: flex;
	text-align: center;
	align-items: center;
	padding: 120px 0;

	.grid {
		grid-template-columns: 1fr 1fr 1fr 1fr;
	}

	${media.lessThan('lg')`
		.grid {
			grid-auto-flow: row;
			grid-template-columns: 1fr 1fr;
		}
	`}

	${media.lessThan('md')`
		padding: 80px 0;

		.grid {
			gap: 20px;
		}

		img {
			min-height: 100%;
		}
	`}

	${media.lessThan('xs')`
		.grid {
			grid-template-columns: 1fr;
		}
	`}
`;

export const ItemDescription = styled.div`
	color: ${theme.colors.solid.brown}cc;
	flex-grow: 1;
	line-height: 1.3;
	font-weight: 400;
	text-align: center;
	font-size: 22px;

	p {
		display: block;
		margin-bottom: 16px;
	}

	ul {
		li {
			list-style: disc;
			margin-bottom: 16px;
		}
	}

	${media.lessThan('md')`
		font-size: 18px;
		line-height: 1.1;
	`}
`;

export const Item = styled.div`
	min-height: 200px;
	width: 100%;
	background-color: #fff;
	border-radius: ${theme.radius.block};
	border: 1px solid ${theme.colors.gray.$2};
	padding: 40px 24px;
	display: flex;
	justify-items: center;
	flex-direction: column;
	align-items: center;
	transition: box-shadow 0.2s;

	& > div:not([class]) {
		font-family: ${theme.layout.fonts.inter};
		font-size: 20px;
		font-weight: 700;
		flex-basis: 50px;
		display: flex;
		align-items: center;
		margin: 24px 0;

		vertical-align: middle;
		line-height: 1;
		text-transform: uppercase;
		color: ${theme.colors.solid.brown};
	}

	&:hover {
		box-shadow: ${theme.layout.shadow.big};
		z-index: 2;
	}

	${media.lessThan('md')`
		& > div:not([class]) {
			font-size: 16px;
			flex-basis: 30px;
		}
		
	`}
`;

export const IconWrapper = styled.div`
	width: 110px;
	height: 110px;
	display: flex;
	align-items: center;
	justify-content: center;
	border-radius: 50%;
	background-image: ${theme.colors.gradients.brown('180deg')};
	background-color: ${theme.colors.solid.brown};

	.icofont {
		color: ${theme.colors.solid.primary};
		font-size: 2.5rem;
	}

	${media.lessThan('md')`
		width: 80px;
		height: 80px;

		.icofont {
			font-size: 2rem;
		}
	`}
`;

export default Wrapper;
