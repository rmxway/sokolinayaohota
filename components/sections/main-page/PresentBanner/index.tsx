import { FC } from 'react';

import { ImageBackground } from '@/components';
import { Container } from '@/components/Layout';
import { ButtonUI } from '@/components/ui';
import { useStore } from '@/hooks';
import { actions } from '@/store/actions';

import { MainText, TextBlock, Wrapper } from './styled';

/** Информационный баннер ресторана с переходом к бронированию. */
export const PresentBanner: FC = () => {
	const { dispatch } = useStore();

	return (
		<Wrapper>
			<Container $direction="row">
				<TextBlock $direction="row" $gap={24} $align="center">
					<MainText>
						<div>
							Ресторан
							<br />
							«Соколиная охота»
						</div>
						это прекрасное место для комфортного отдыха даже самых
						взыскательных гурманов в необычном и очаровательном
						интерьере.
					</MainText>
					<p>
						<strong>Уважаемые гости!</strong>
						<span>
							Малый банкетный зал и зал Русская Усадьба
							функционирует в прежнем режиме.
							<br />
							Принимаем заказы на все залы!
						</span>
					</p>
					<ButtonUI
						$primary
						onClick={() => dispatch(actions.changeModal('order'))}
					>
						Заказать зал
					</ButtonUI>
				</TextBlock>
			</Container>
			<ImageBackground image="/assets/img/wrapper-text.jpg" />
		</Wrapper>
	);
};

export default PresentBanner;
