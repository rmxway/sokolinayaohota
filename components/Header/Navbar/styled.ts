import { motion, Variants } from 'framer-motion';
import { styled, css } from 'styled-components';

import { defaultTheme as theme } from '@/theme';
import { media } from '@/theme/media';

export const DesktopNav = styled.div`
	display: flex;
	align-items: center;
	justify-items: center;
	margin: 10px 0 5px 0;
	transition: right 2s;
	cursor: default;

	${media.lessThan('md')`
		display: none;
	`}
`;

export const BurgerButton = styled.button<{ $open: boolean }>`
	position: relative;
	display: none;

	width: 22px;
	height: 22px;
	margin-left: auto;
	padding: 0;
	cursor: pointer;

	span {
		position: relative;
		top: 0;
		display: block;
		width: 100%;
		height: 2px;
		border-radius: 10px;
		background-color: ${theme.colors.solid.white};
		transition: all 0.25s ease-in-out;
		transform-origin: 50%;
	}

	.second-line {
		margin: 6px 0;
	}

	${(props) =>
		props.$open &&
		css`
			.first-line {
				top: 8px;
				transform: rotate(45deg);
				width: 110%;
			}

			.second-line {
				opacity: 0;
				width: 0;
			}

			.third-line {
				top: -8px;
				transform: rotate(-45deg);
				width: 110%;
			}
		`}

	${media.lessThan('md')`
		display: block;
	`}
`;

export const MobileNav = styled(motion.div)`
	position: fixed;
	top: 0;
	bottom: 0;
	width: calc(100% - 90px);
	overflow-y: auto;

	display: flex;
	flex-direction: column;
	align-items: center;

	background-image: ${theme.colors.gradients.black()};
	box-shadow: ${theme.layout.shadow.big};
	margin: 0;
	padding: 40px;
	z-index: 20;

	svg,
	img {
		display: block;
		margin-top: auto;
		margin-bottom: auto;
		pointer-events: none;
		opacity: 0.85;
		mix-blend-mode: luminosity;
		max-width: 75%;
		object-fit: contain;
	}
`;

export const mobileNavVariant: Variants = {
	start: {
		left: '-100%',
	},
	end: {
		left: 0,
		transition: {
			type: 'tween',
			ease: 'easeInOut',
			delay: 0.2,
			staggerChildren: 0.06,
			delayChildren: 0.4,
		},
	},
};

export const Wrapper = styled(motion.div)`
	position: fixed;
	top: 0;
	left: 0;
	height: 100vh;
	width: 100%;
	background-color: #00000099;
	backdrop-filter: blur(3px);
	pointer-events: none;
	z-index: 10;
	opacity: 0;
	cursor: pointer;
`;

export const wrapperVariant: Variants = {
	start: { opacity: 0 },
	end: {
		opacity: 1,
		pointerEvents: 'all',
	},
};

export const NavbarItem = styled(motion.div)<{ $active?: boolean }>`
	${({ $active }) => css`
		position: relative;
		display: inline-block;
		font-family: ${theme.layout.fonts.header};
		font-size: 22px;
		color: ${theme.colors.solid.white};
		text-decoration: none;
		border-bottom: 2px solid transparent;
		padding: 0 30px;
		transition: color 0.2s;

		&:after {
			content: '';
			height: 15px;
			width: 1px;
			background-color: #fff5;
			position: absolute;
			right: 0;
			top: 6px;
		}

		&:last-child {
			&:after {
				display: none;
			}
			padding-right: 0;
		}

		a {
			position: absolute;
			top: 0;
			left: 0;
			width: 100%;
			height: 100%;
			z-index: 1;
		}

		${
			$active &&
			css`
				color: ${theme.colors.solid.primary};
			`
		}

		&:hover {
			color: ${theme.colors.solid.primary};
		}

		${media.lessThan('md')`
			font-size: 1.75rem;
			margin-bottom: 1rem;
			color: ${theme.colors.solid.primary}77;

			${
				$active &&
				css`
					color: ${theme.colors.solid.primary};
				`
			}

			&:after {
				display: none;
			}

			&:hover {
				color: ${theme.colors.solid.white};
			}
		`}
	`}
`;

export const navbarItemVariant: Variants = {
	start: {
		opacity: 0,
		left: -20,
	},
	end: {
		opacity: 1,
		left: 0,
		transition: {
			duration: 0.1,
			type: 'spring',
			stiffness: 200,
			damping: 20,
		},
	},
};
