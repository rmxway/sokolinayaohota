import { ImageBackground } from '@/components';
import { FormOrder } from '@/components/FormOrder';
import { Container, Grid, Title } from '@/components/Layout';
import imageBack from '/assets/img/discount.jpg';
import { apiUrl } from '@/services/variable';

import { Discount, Wrapper } from './styled';

/** Баннер с предложением скидки и формой заявки. */
export const DiscountBlock = () => (
	<Wrapper>
		<Container $grid $direction="column" $gap={10} $center>
			<Grid $align="center" $justify="center" $direction="row">
				<Title $color="white" $family="header">
					Оставьте заявку
					<br />
					прямо сейчас и получите
					<div>дополнительную скидку</div>
				</Title>
				<Discount>
					<div>10%</div>
				</Discount>
			</Grid>
			<FormOrder
				name="discount-form"
				fetchUrl={apiUrl('send-user-request')}
			/>
		</Container>
		<ImageBackground image={imageBack} />
	</Wrapper>
);
export default DiscountBlock;
