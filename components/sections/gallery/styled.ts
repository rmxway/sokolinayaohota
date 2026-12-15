import { styled } from 'styled-components';

import { GalleryImage } from '@/components/sections/main-page/GalleryBlock/styled';
import { defaultTheme as theme, media } from '@/theme';

export const WrapperGalleryPage = styled.div`
	padding-bottom: 40px;
	width: 100%;

	.gallery-grid {
		grid-template-columns: repeat(4, 1fr);
		width: 100%;

		${GalleryImage} {
			height: 240px;
			width: 100%;
		}

		${media.lessThan('lg')`
			grid-template-columns: repeat(3, 1fr);

			${GalleryImage} {
				height: 200px;			
			}
		`}

		${media.lessThan('md')`
			grid-template-columns: repeat(2, 1fr);
		`}

		${media.lessThan('xs')`
			grid-template-columns: 1fr;
        `}
	}
`;

export const CategoryButton = styled.button<{ $active: boolean }>`
	font-size: 20px;
	font-family: ${theme.layout.fonts.inter};
	color: ${({$active}) =>
		!$active
			? theme.colors.gray.$5
			: theme.colors.solid.secondary};
	cursor: pointer;
	transition: all 0.2s;
	padding: 0;
	margin-right: 16px;
	margin-bottom: 8px;
`;

export default WrapperGalleryPage;
