import { Variants } from 'framer-motion';
import { styled } from 'styled-components';

import { Container, Title } from '@/components/Layout';
import { Ellipsis } from '@/components/ui/Preloader/styled';
import { defaultTheme as theme } from '@/theme';
import { media } from '@/theme/media';

export const Wrapper = styled.div`
	position: relative;
	background-image: linear-gradient(
		90deg,
		#fcfaf5 0%,
		#fcfaf5dd 39%,
		#fcfaf599 57%,
		#fcfaf533 80%,
		#fcfaf500 100%
	);
	padding: 120px 0;
	width: 100%;

	${Ellipsis} {
		position: absolute;
		left: calc(50% - 30px);
		top: calc(50% - 30px);
	}

	h1 {
		color: ${theme.colors.solid.disabled};
	}

	${media.lessThan('md')`
		padding: 80px 0 400px;
		background-image: linear-gradient(180deg, #FCFAF5 0%, #FCFAF5ee 39%, #FCFAF5aa 57%, #FCFAF522 80%, #FCFAF500 100%);
	`}

	${media.lessThan('sm')`
		${Container} {
			padding: 0;
		}
	`}
`;

export const SlideContainer = styled.div<{ $isLoaded: boolean }>`
	position: relative;
	display: grid;
	bottom: -4px;
	width: 100%;
	gap: 80px;
	grid-auto-flow: column;
	grid-template-columns: 1fr 1fr;
	opacity: ${(props) => (props.$isLoaded ? 1 : 0)};
	transition: opacity 0.5s;

	${media.lessThan('xl')`
		grid-template-columns: 1.5fr 1fr;
		grid-auto-flow: row;
	`}

	${media.lessThan('md')`
		grid-template-columns: 1fr;
		grid-auto-flow: row;
	`}
`;

export const Info = styled.div`
	position: relative;
	display: block;
	color: ${theme.colors.solid.brown};
	padding-bottom: 72px;
	min-width: 1%;

	${Title} {
		font-size: 48px;
	}

	p {
		display: -webkit-box;

		font-size: 24px;
		line-height: 1.2;
		line-clamp: 6;
		-webkit-line-clamp: 6;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	${media.lessThan('md')`
		margin-bottom: 20px;

		${Title} {
			font-size: 36px;
		}

		p {
			line-clamp: 8;
			-webkit-line-clamp: 8;
			font-size: 20px;
			line-height: 1.4;
		}
	`}

	${media.lessThan('sm')`
		padding-left: 20px;
		padding-right: 20px;
	`}
`;

export const Controllers = styled.div`
	position: absolute;
	bottom: 0;
	left: 0;
	right: 0;
	height: 50px;
	display: flex;
	align-items: center;
	justify-content: space-between;
	z-index: 2;

	.btn-next,
	.btn-prev {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 50px;
		height: 50px;
		cursor: pointer;
		opacity: 0.5;

		&:hover {
			opacity: 1;
		}

		&.swiper-button-disabled {
			pointer-events: none;
			cursor: default;
		}
	}

	.btn-prev {
		transform: scale(-1, 1);
	}

	.slider-pagination {
		margin: 0;
		margin-bottom: 6px;
		padding: 0;

		.dot {
			margin: 0 6px;
			width: 10px;
			height: 10px;
			opacity: 1;
			background: none;
			border: 1px solid ${theme.colors.solid.secondary};
		}

		.swiper-pagination-bullet-active {
			background: ${theme.colors.solid.secondary};
		}
	}

	${media.lessThan('sm')`
		padding: 0 20px;
	`}
`;

export const animateTitle: Variants = {
	hidden: {
		opacity: 0,
	},
	visible: {
		opacity: 1,
		transition: {
			duration: 0.2,
			delay: 0.2,
			type: 'tween',
		},
	},
};

export const animateText: Variants = {
	hidden: {
		opacity: 0,
	},
	visible: {
		opacity: 1,
		transition: {
			delay: 0.25,
			duration: 0.25,
			type: 'tween',
			ease: 'easeOut',
		},
	},
};

export default Wrapper;
