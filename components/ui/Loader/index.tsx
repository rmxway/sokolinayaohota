import { FC } from 'react';

import { StyledLoader, Wrapper } from './styled';

/** Настройки компактного loader-индикатора. */
interface LoaderTypes {
	/** Показывать индикатор. */
	loading: boolean;
}

/** Показывает компактный индикатор только во время загрузки. */
const Loader: FC<LoaderTypes> = ({ loading }) =>
	loading ? (
		<Wrapper>
			<StyledLoader />
		</Wrapper>
	) : null;

export { Loader };
export default Loader;
