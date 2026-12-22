import { useMotionValueEvent, useScroll } from 'framer-motion';
import { useLocation } from 'react-router';
import { FC, useLayoutEffect, useRef, useState } from 'react';
import { useBreakpointChange, useStore } from '@/hooks';

import { Container, Grid, Title } from '@/components/Layout';
import { ModalFormOrder } from '@/components/ModalFormOrder';
import { ButtonUI } from '@/components/ui';
import { Logo } from './Logo';
import { Navbar } from './Navbar';

import { isMainPage } from '@/services/variable';
import { actions } from '@/store/actions';
import { jsBreakpoints } from '@/theme';

import { Banner, BannerImage, Header, Wrapper } from './styled';
import bannerImage from '/assets/img/banner.jpg';

/** Шапка сайта с логотипом, навигацией и формой заказа в модальном окне. */
const HeaderBlock: FC = () => {
	const [showHeader, setShowHeader] = useState(true);
	const prevScrollY = useRef<number>(0);
	const { pathname } = useLocation();
	const path = pathname || '';
	const { scrollY } = useScroll();
	const { state, dispatch } = useStore();

	const bannerRef = useRef<HTMLDivElement>(null);
	const [bannerHeight, setBannerHeight] = useState(0);

	const { breakpoint: bp } = useBreakpointChange();

	useMotionValueEvent(scrollY, 'change', (latest) => {
		if (
			prevScrollY.current > 300 &&
			window?.outerWidth <= Number(jsBreakpoints.md)
		) {
			setShowHeader(prevScrollY.current > latest);
		} else {
			setShowHeader(true);
		}

		prevScrollY.current = latest;
	});

	useLayoutEffect(() => {
		if (bannerRef.current) {
			setBannerHeight(bannerRef.current.clientHeight);
		}
	}, [bp, path]);

	return (
		<>
			<Wrapper id="header" $isMainPage={isMainPage(path)}>
				<Header
					initial={{ top: 0 }}
					animate={{
						top: showHeader ? 0 : '-200px',
						transition: {
							type: 'tween',
							delay: 0.2,
							duration: 0.5,
						},
					}}
				>
					<Container $grid $center $spaceBetween>
						<Logo />
						<Grid $align="center" $justify="space-between" $w100>
							<Navbar />
						</Grid>
					</Container>
				</Header>

				{isMainPage(path) ? (
					<>
						<Banner ref={bannerRef}>
							<Container $grid $gap={40} $direction="row" $center>
								<Title $color="white" $family="header">
									Роскошные банкетные залы <br />
									для проведения вашего мероприятия
								</Title>
								<Title
									as="span"
									$color="primary"
									$family="header"
								>
									в самом зеленом парке Москвы
								</Title>
								<ButtonUI
									$primary
									$icon="arrow"
									onClick={() =>
										dispatch(actions.changeModal('order'))
									}
								>
									Забронировать столик
								</ButtonUI>
							</Container>
							<BannerImage
								className="scroll-lock-compensate"
								src={bannerImage}
								$height={`${bannerHeight}px`}
							/>
						</Banner>
					</>
				) : null}
			</Wrapper>
			<ModalFormOrder
				show={state.modal === 'order'}
				onClose={() => dispatch(actions.changeModal(null))}
			/>
		</>
	);
};

export { HeaderBlock };
export default HeaderBlock;
