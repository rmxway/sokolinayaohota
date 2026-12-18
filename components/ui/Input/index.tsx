import { Icon } from '@/components';
import icofont from '@/src/assets/fonts/icofont/icofont.json';

import {
	animateError,
	InputBlockWrapper,
	InputError,
	InputWrapper,
} from './styled';
import { useInputMask } from './useInputMask';
import { memo } from 'react';
import { FieldError } from 'react-hook-form';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
	/** Uniq name for field */
	name: string;
	success?: boolean;
	danger?: boolean;
	disabled?: boolean;
	error?: FieldError;
	/** Маска: 9 — цифра, a — буква, * — буква или цифра. */
	mask?: string;
	icon?: keyof typeof icofont;
}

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
		mask,
		className,
		value,
		defaultValue,
		onChange,
		onBlur,
		...props
	}: InputProps) => {
		const maskedInput = useInputMask({
			mask,
			value,
			defaultValue,
			onChange,
		});

		return (
			<InputBlockWrapper>
				<InputWrapper
					className={className}
					$disabled={disabled}
					$success={success}
					$danger={!!error || danger}
					htmlFor={name}
				>
					<input
						name={name}
						value={maskedInput.value}
						defaultValue={maskedInput.defaultValue}
						onChange={maskedInput.onChange}
						onBlur={onBlur}
						id={name}
						disabled={disabled}
						autoComplete="off"
						aria-invalid={!!error || danger}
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
		);
	},
);

export { InputUI };
export default InputUI;
