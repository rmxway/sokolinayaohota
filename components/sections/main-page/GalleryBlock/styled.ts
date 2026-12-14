import { motion, Variants } from 'framer-motion';
import { styled } from 'styled-components';

import { WrapperFetchedImage } from '@/components/Layout/FetchedImage';
import { Grid, Container } from '@/components/Layout';
import { defaultTheme as theme } from '@/theme/defaultTheme';
import { media } from '@/theme/media';

export const Wrapper = styled.div`
	position: relative;
	width: 100%;
	display: flex;
	align-items: center;
	padding: 120px 0;
	z-index: 1;

	${Grid} {
		grid-template-columns: repeat(4, 1fr);
	}

	.swiper {
		width: 100%;
		max-width: 100%;
		overflow: hidden;
		padding: 0 20px;
		margin: 0;
	}

	.swiper-wrapper {
		align-items: stretch;
	}

	.swiper-slide {
		width: auto;
		max-width: none;
		margin: 0;
		overflow: hidden;
	}

	${media.lessThan('lg')`
		overflow-x: hidden;

		${Container} {
			max-width: 100%;
			padding: 0;
		}
	`}

	${media.lessThan('md')`
		padding: 80px 0;
	`}
`;

export const GalleryImage = styled(motion.div)`
	position: relative;
	top: 0;

	border-radius: ${theme.radius.block};
	overflow: hidden;
	box-shadow: none;
	height: 280px;

	cursor: zoom-in;
	transition: 0.2s;

	${WrapperFetchedImage} {
		width: 100%;
		height: 100%;
	}

	&:hover {
		top: -2px;
		box-shadow: ${theme.layout.shadow.gallery};
	}

	${media.lessThan('lg')`
		width: 200px;
	`}
`;

export const galleryImageAnimation: Variants = {
	start: {
		scale: 0,
	},
	end: {
		scale: 1,
	},
};

export default Wrapper;
