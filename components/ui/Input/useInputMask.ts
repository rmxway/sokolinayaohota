import { useRef } from 'react';

import {
	applyMask,
	getCursorPosition,
	getMaskPrefix,
	getMaskValueLength,
} from './mask';

type InputValue = React.InputHTMLAttributes<HTMLInputElement>['value'];

/** Параметры маскирования значения input. */
interface UseInputMaskParams {
	/** Маска: `9` — цифра, `a` — буква, `*` — буква или цифра. */
	mask?: string;
	/** Контролируемое значение поля. */
	value?: InputValue;
	/** Начальное значение неконтролируемого поля. */
	defaultValue?: React.InputHTMLAttributes<HTMLInputElement>['defaultValue'];
	/** Обработчик изменения исходного input. */
	onChange?: React.ChangeEventHandler<HTMLInputElement>;
}

/** Возвращает замаскированное значение и обработчик изменения input. */
export const useInputMask = ({
	mask,
	value,
	defaultValue,
	onChange,
}: UseInputMaskParams) => {
	const maskedValue =
		mask && value != null ? applyMask(String(value), mask) : value;
	const maskedDefaultValue =
		mask && defaultValue != null
			? applyMask(String(defaultValue), mask)
			: defaultValue;
	const previousValueRef = useRef(
		(maskedValue ?? maskedDefaultValue ?? '').toString(),
	);

	const handleChange: React.ChangeEventHandler<HTMLInputElement> = (
		event,
	) => {
		if (!mask) {
			onChange?.(event);
			return;
		}

		const input = event.currentTarget;
		const cursorPosition = input.selectionStart ?? input.value.length;
		const rawLengthBeforeCursor = getMaskValueLength(
			input.value.slice(0, cursorPosition),
			mask,
		);
		const maskPrefix = getMaskPrefix(mask);
		const prefixWasDeleted =
			!!maskPrefix &&
			previousValueRef.current.startsWith(maskPrefix) &&
			!input.value.startsWith(maskPrefix) &&
			getMaskValueLength(input.value, mask) > 0;
		const nextValue = prefixWasDeleted ? '' : applyMask(input.value, mask);

		input.value = nextValue;
		previousValueRef.current = nextValue;
		const nextCursorPosition = getCursorPosition(
			nextValue,
			mask,
			rawLengthBeforeCursor,
		);
		input.setSelectionRange(nextCursorPosition, nextCursorPosition);
		onChange?.(event);
	};

	return {
		value: maskedValue,
		defaultValue: maskedDefaultValue,
		onChange: handleChange,
	};
};
