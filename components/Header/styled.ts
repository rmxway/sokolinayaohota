import { motion } from 'framer-motion';
import { styled } from 'styled-components';

import { Button } from '@/components/ui/Button/styled';
import { media } from '@/theme';
import { Title } from '@/components/Layout';

export const Wrapper = styled.div<{ $isMainPage: boolean }>`
	position: relative;
	display: flex;
	width: 100%;
	flex-direction: column;
`;

export const Header = styled(motion.header)`
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	z-index: 100;
	padding: 12px 0;

	background-color: #0e0a07bb;
	backdrop-filter: blur(4px);
	display: flex;
	flex-direction: row;
	align-items: center;
	justify-content: space-between;
	z-index: 200;

	${media.lessThan('md')`
		position: fixed;
		top: 0;	
		width: 100%;

		${Button} {
			display: none;
		}
	`}
`;

export const BannerImage = styled.img<{ $height?: string }>`
	position: fixed;
	inset: 0;
	width: 100%;
	height: ${({ $height }) => `${$height}` || '100%'};
	object-fit: cover;
	object-position: center center;
	z-index: -1;
`;

export const Banner = styled.div`
	display: flex;
	flex-direction: column;
	color: #fff;
	justify-content: center;
	text-align: center;
	gap: 40px;
	flex-wrap: nowrap;
	min-height: 1040px;
	z-index: 0;
	padding: 40px 0;

	&:before {
		position: absolute;
		inset: 0;
		content: '';
		background-image: linear-gradient(
			180deg,
			#060906aa 0%,
			#060906bb 42%,
			#060906aa 70%,
			#06090655 100%
		);
	}

	${Title} {
		font-size: 80px;
	}

	span.${Title.styledComponentId} {
		font-size: 48px;
	}

	${media.lessThan('md')`
		min-height: 500px;
		padding-top: 100px;

		${Title}, span.${Title.styledComponentId} {			
			font-size: 40px;
		}
	`}
`;

export default Wrapper;
