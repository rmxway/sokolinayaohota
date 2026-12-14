import { useContext, useEffect, useRef, useState } from 'react';

import { AppContext, DispatchType, InitialStateType } from '@/store/reducers';

import { BreakpointName, jsBreakpoints } from './theme';

export const useStore = (): {
	state: InitialStateType;
	dispatch: DispatchType;
} => {
	const { state, dispatch } = useContext(AppContext);

	return { state, dispatch };
};

let scrollbarWidthSet = false;

const getScrollbarWidth = (): number => {
	const el = document.createElement('div');
	el.style.cssText =
		'visibility:hidden;overflow:scroll;position:absolute;width:100px;height:100px';
	document.body.appendChild(el);
	const width = el.offsetWidth - el.clientWidth;
	el.remove();
	return width;
};

/**
 * Блокирует скролл страницы без скачка (компенсирует ширину скроллбара через padding-right)
 * @param locked - true для блокировки, false для разблокировки
 */
export const useScrollLock = (locked: boolean) => {
	useEffect(() => {
		if (typeof document === 'undefined') return;

		// Устанавливаем CSS-переменную один раз (измерение через элемент со скроллом)
		if (!scrollbarWidthSet) {
			const scrollbarWidth = getScrollbarWidth();
			document.documentElement.style.setProperty(
				'--scrollbar-width',
				`${scrollbarWidth}px`,
			);
			scrollbarWidthSet = true;
		}

		// Переключаем класс
		if (locked) {
			document.documentElement.classList.add('scroll-lock');
			document.body.classList.add('scroll-lock');
		} else {
			document.documentElement.classList.remove('scroll-lock');
			document.body.classList.remove('scroll-lock');
		}

		return () => {
			document.body.classList.remove('scroll-lock');
		};
	}, [locked]);
};

/**
 * @argument breakpointMobile ('lg' | 'md' и т.д.) Устанавливает брейкпоинт ниже которого isMobile будет true. По умолчанию 'lg'.
 * @return isMobile (boolean)
 * @return breakpoint (string) Возвращает название экрана в зависимости от ширины окна
 */
export const useBreakpointChange = (
	breakpointMobile: BreakpointName = 'lg',
) => {
	const [breakpoint, setBreakpoint] = useState<BreakpointName>('lg');
	const [isMobile, setIsMobile] = useState<boolean>();

	const prevBreakpointRef = useRef<BreakpointName>(breakpoint);
	const prevIsMobileRef = useRef<boolean>(isMobile);
	const rafRef = useRef<number>(0);

	useEffect(() => {
		const bp = Object.entries(jsBreakpoints);

		const resize = () => {
			const width = window.innerWidth;

			if (rafRef.current) {
				cancelAnimationFrame(rafRef.current);
			}

			rafRef.current = requestAnimationFrame(() => {
				let newBreakpoint: BreakpointName = 'lg';
				let newIsMobile: boolean = false;

				for (const [key, val] of bp) {
					if (Number(val) >= width) {
						newBreakpoint = key as BreakpointName;
						newIsMobile =
							width <= Number(jsBreakpoints[breakpointMobile]);
					}
				}

				if (newBreakpoint !== prevBreakpointRef.current) {
					prevBreakpointRef.current = newBreakpoint;
					setBreakpoint(newBreakpoint);
				}

				if (newIsMobile !== prevIsMobileRef.current) {
					prevIsMobileRef.current = newIsMobile;
					setIsMobile(newIsMobile);
				}
			});
		};

		window.addEventListener('resize', resize);
		resize();

		return () => {
			window.removeEventListener('resize', resize);
			if (rafRef.current) {
				cancelAnimationFrame(rafRef.current);
			}
		};
	}, [breakpointMobile]);

	return { breakpoint, isMobile };
};
