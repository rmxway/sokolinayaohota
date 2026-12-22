import { Icon } from '@/components';
import { Container, Flexbox, Grid, Title } from '@/components/Layout';
import { useStore } from '@/hooks';

import { Copyright, InfoBlock, MapWrapper, Wrapper } from './styled';

type ContactsProps = {
	additionalLayer?: React.ReactNode;
};

/**
 *
 * @param additionalLayer - добавить любой контент или компонент в область под заголовком
 * @returns
 */
export const FooterBlock = ({ additionalLayer }: ContactsProps) => {
	const { state } = useStore();

	return (
		<Wrapper>
			<Container $grid $gap={40} $direction="row" $center>
				<Title $color="primary" $align='center'>
					Как с нами <span>связаться ?</span>
				</Title>
				{additionalLayer}
				<Grid $w100 $gap={0} className="info-grid">
					<Flexbox $direction="row">
						<InfoBlock>
							<div>
								<Icon icon="mail" /> E-mail:
							</div>
							<span>info@sokolinayaohota.ru</span>
						</InfoBlock>
						<InfoBlock>
							<div>
								<Icon icon="phone" /> Телефон:
							</div>
							<span>
								<a href="tel:+74992693833">
									+7 (499) 269-38-33
								</a>
							</span>
						</InfoBlock>
						<InfoBlock>
							<div>
								<Icon icon="time" /> Режим работы:
							</div>
							<span>Ежедневно 10:00 — 23:00</span>
						</InfoBlock>
						<InfoBlock>
							<div>
								<Icon icon="location" /> Адрес:
							</div>
							<span>
								пр-д Сокольнического круга, д. 11, <br />
								парк Сокольники, Москва
							</span>
						</InfoBlock>
					</Flexbox>
					<MapWrapper>
						<img src="/assets/img/sokolinnaya_map_optimized.jpg" alt="map" />
					</MapWrapper>
				</Grid>

				<Copyright>
					© 2010–{state?.year} «Соколиная охота». Банкетный комплекс в
					парке Сокольники.
				</Copyright>
			</Container>
		</Wrapper>
	);
};
