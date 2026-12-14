import {
	createContext,
	FC,
	PropsWithChildren,
	useMemo,
	useReducer,
} from 'react';

import { CHANGE_MODAL, CHANGE_TOP_PANEL, actions } from './actions';

export type ModalState = 'order' | null;

export type InitialStateType = {
	modal: ModalState;
	topPanel: string;
	year: number;
};

type ActionTypes = ReturnType<
	typeof actions.changeModal | typeof actions.changeTopPanel
>;

export type DispatchType = React.Dispatch<ActionTypes>;

export const initialState = {
	modal: null,
	topPanel: '',
	year: new Date().getFullYear(),
};

type InitialContextType = {
	state: InitialStateType;
	dispatch: DispatchType;
};

export const AppContext = createContext<InitialContextType>({
	state: initialState,
	dispatch: () => null,
});

export const reducer = (state: InitialStateType, action: ActionTypes) => {
	switch (action.type) {
		case CHANGE_MODAL:
			return {
				...state,
				modal: action.payload,
			};
		case CHANGE_TOP_PANEL:
			return {
				...state,
				topPanel: action.payload,
			};
		default:
			return state;
	}
};

export const AppProvider: FC<PropsWithChildren> = ({ children }) => {
	const [state, dispatch] = useReducer(reducer, initialState);
	const value = useMemo(() => ({ state, dispatch }), [state, dispatch]);

	return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
