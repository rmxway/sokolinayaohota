import { motion } from 'framer-motion';
import { styled, css } from 'styled-components';

export const FormStyled = styled.form<{ $fetching?: boolean }>`
	position: relative;
	opacity: 1;
	width: 100%;

	${(props) =>
		props.$fetching &&
		css`
			pointer-events: none;
			opacity: 0.5;
		`}
`;

export const FinalText = styled(motion.div)<{ $valid: boolean }>`
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	display: flex;
	align-items: center;
	justify-content: center;
	text-align: center;
	z-index: 0;
	font-family: ${(props) => props.theme.layout.fonts.header};
	color: ${({$valid, theme}) =>
		$valid
			? theme.colors.solid.white
			: theme.colors.solid.danger};
	font-size: 32px;
`;

export default FinalText;
