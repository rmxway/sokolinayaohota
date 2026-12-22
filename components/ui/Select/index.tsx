import { FC, useState } from 'react';
import { useFormContext } from 'react-hook-form';

import { Icon } from '@/components/Icon';
import { InputProps, InputUI } from '@/components/ui';

import { SelectWrapper } from './styled';

/** Настройки выпадающего списка, интегрированного с react-hook-form. */
interface SelectProps extends InputProps {
	/** Варианты, доступные для выбора. */
	values: string[];
	/** Имя поля формы. */
	name: string;
}

/** Кастомный select на базе InputUI и контекста react-hook-form. */
export const SelectUI: FC<SelectProps> = ({
	values: selectValues,
	name,
	...props
}) => {
	const [isOpen, setOpen] = useState(false);

	const { register, setValue } = useFormContext();

	const handleOpen = (val: string) => {
		setValue(name, val);
		setOpen(false);
	};

	return (
		<SelectWrapper $opened={isOpen}>
			<InputUI {...props} {...register(name)} />
			<button
				data-testid="select-toggle-button"
				type="button"
				onClick={() => setOpen((prev) => !prev)}
			>
				<Icon icon="arrow-simple" />
			</button>

			{isOpen && (
				<ul>
					{selectValues.map((val) => (
						<li key={val}>
							<button
								type="button"
								onClick={() => handleOpen(val)}
							>
								{val}
							</button>
						</li>
					))}
				</ul>
			)}
		</SelectWrapper>
	);
};

export default SelectUI;
