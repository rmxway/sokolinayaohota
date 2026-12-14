import { styled } from 'styled-components';

import { media } from '@/theme';

export const Wrapper = styled.div`
	position: relative;
	display: flex;
	text-align: center;
	align-items: center;
	height: auto;
	padding: 120px 0;
	width: 100%;

	&:before {
		content: '';
		position: absolute;
		background-color: #ffffffaa;
		width: 100%;
		height: 100%;
		top: 0;
		left: 0;
	}

	${media.lessThan('md')`
		padding: 80px 0;
	`}
`;

export default Wrapper;
