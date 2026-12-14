import { Icon } from '@/components';
import icofont from '@/src/assets/fonts/icofont/icofont.json';

import {
	animateError,
	InputBlockWrapper,
	InputError,
	InputWrapper,
} from './styled';
import { memo } from 'react';
import { FieldError } from 'react-hook-form';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
	/** Uniq name for field */
	name: string;
	success?: boolean;
	danger?: boolean;
	disabled?: boolean;
	error?: FieldError;
	// maskType?: 'phone';
	icon?: keyof typeof icofont;
}

/*
import InputMask from 'react-input-mask';

const mask = () => {
	if (maskType === 'phone') {
		return '(999)9999999';
	}
	return '';
};
*/

/**
 *
 * @param {string} name
 * @param {string} icon
 * @param {boolean} success
 * @param {boolean} danger
 * @example <InputUI icon='phone' placeholder="Enter your phone" value="" success/>
 * @returns
 */
const InputUI = memo(
	({
		name,
		icon,
		success,
		danger,
		disabled,
		error,
		// maskType,
		className,
		value,
		onChange,
		onBlur,
		...props
	}: InputProps) => (
		<InputBlockWrapper>
			<InputWrapper
				className={className}
				$disabled={disabled}
				$success={success}
				$danger={!!error || danger}
				htmlFor={name}
			>
				<input
					// mask={mask()}
					name={name}
					value={value}
					onChange={onChange}
					onBlur={onBlur}
					id={name}
					disabled={disabled}
					autoComplete="off"
					{...props}
				/>
				{icon ? <Icon icon={icon} /> : null}
				<div />
			</InputWrapper>
			{error && (
				<InputError
					variants={animateError}
					initial="start"
					animate="end"
					exit="end"
				>
					{error.message}
				</InputError>
			)}
		</InputBlockWrapper>
	),
	(prev, next) => prev.value == next.value,
);

export { InputUI };
export default InputUI;
