import { AnimatePresence } from 'framer-motion';
import React, {
	FC,
	ReactNode,
	useEffect,
	useRef,
	useSyncExternalStore,
} from 'react';
import { createPortal } from 'react-dom';

import { Icon } from '@/components';
import { Title } from '@/components/Layout';
import { useScrollLock } from '@/hooks';

import {
	animationWindow,
	animationWrapper,
	CloseButton,
	ModalWindow,
	ModalWrapper,
} from './styled';

export interface ModalProps {
	header?: string;
	show: boolean;
	fullscreen?: boolean;
	gallery?: boolean;
	onClose?: () => void;
	children?: ReactNode;
}

const emptySubscribe = () => () => {};

function useMounted() {
	return useSyncExternalStore(
		emptySubscribe, // нет внешнего хранилища — пустая подписка
		() => true, // снапшот на клиенте
		() => false, // снапшот на сервере (и во время гидратации)
	);
}

export const Modal: FC<ModalProps> = ({
	header,
	show,
	fullscreen,
	gallery,
	onClose,
	children,
}) => {
	const wrapperRef = useRef<HTMLDivElement>(null);
	const closeRef = useRef<HTMLButtonElement>(null);
	const mounted = useMounted();

	useScrollLock(show);

	useEffect(() => {
		if (!show) return () => undefined;

		const handleEscape = (e: KeyboardEvent) => {
			if (e.key === 'Escape') {
				onClose?.();
			}
		};

		document.addEventListener('keydown', handleEscape);
		return () => document.removeEventListener('keydown', handleEscape);
	}, [show, onClose]);

	const handleClose = (e: React.MouseEvent) => {
		const { target } = e;

		if (target === wrapperRef.current || target === closeRef.current) {
			return onClose && onClose();
		}
		return null;
	};

	if (!mounted) return null;

	return createPortal(
		<AnimatePresence>
			{show && (
				<ModalWrapper
					data-testid="modal-wrapper"
					variants={animationWrapper}
					initial="start"
					animate="end"
					exit="start"
					onClick={handleClose}
					ref={wrapperRef}
				>
					<ModalWindow
						data-testid="modal-window"
						variants={animationWindow}
						$fullscreen={fullscreen}
						$gallery={gallery}
					>
						{header && (
							<Title className="modal-header" $size="30px">
								{header}
							</Title>
						)}
						<CloseButton
							data-testid="modal-close-button"
							ref={closeRef}
						>
							<Icon icon="close" size={10} />
						</CloseButton>

						{children}
					</ModalWindow>
				</ModalWrapper>
			)}
		</AnimatePresence>,
		document.body,
	);
};

export default Modal;
