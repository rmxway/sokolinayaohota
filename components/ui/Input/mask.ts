const MASK_TOKENS = {
	'9': (char: string) => /\d/.test(char),
	a: (char: string) => /[a-zа-яё]/i.test(char),
	'*': (char: string) => /[a-zа-яё\d]/i.test(char),
} as const;

type MaskToken = keyof typeof MASK_TOKENS;

const isMaskToken = (char: string): char is MaskToken => char in MASK_TOKENS;

export const getMaskPrefix = (mask: string) => {
	const firstTokenIndex = [...mask].findIndex(isMaskToken);

	return firstTokenIndex === -1 ? mask : mask.slice(0, firstTokenIndex);
};

const getMaskValue = (value: string, mask: string) => {
	let maskIndex = 0;
	let rawValue = '';

	for (const char of value) {
		let literalConsumed = false;

		while (maskIndex < mask.length && !isMaskToken(mask[maskIndex])) {
			if (mask[maskIndex] === char) {
				maskIndex += 1;
				literalConsumed = true;
				break;
			}
			maskIndex += 1;
		}

		if (literalConsumed) continue;
		if (maskIndex >= mask.length) break;

		if (MASK_TOKENS[mask[maskIndex] as MaskToken](char)) {
			rawValue += char;
			maskIndex += 1;
		}
	}

	return rawValue;
};

export const applyMask = (value: string, mask: string) => {
	const rawValue = getMaskValue(value, mask);
	let rawIndex = 0;
	let maskedValue = '';

	for (let maskIndex = 0; maskIndex < mask.length; maskIndex += 1) {
		const maskChar = mask[maskIndex];

		if (isMaskToken(maskChar)) {
			const valueChar = rawValue[rawIndex];
			if (!valueChar) break;

			maskedValue += valueChar;
			rawIndex += 1;
		} else {
			if (rawIndex >= rawValue.length) break;

			maskedValue += maskChar;
		}
	}

	return maskedValue;
};

export const getMaskValueLength = (value: string, mask: string) =>
	getMaskValue(value, mask).length;

export const getCursorPosition = (
	value: string,
	mask: string,
	rawLength: number,
) => {
	let rawIndex = 0;

	for (let index = 0; index < value.length; index += 1) {
		if (isMaskToken(mask[index])) {
			rawIndex += 1;
			if (rawIndex >= rawLength) return index + 1;
		}
	}

	return value.length;
};
