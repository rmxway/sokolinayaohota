import { ModalState } from './reducers';

export const CHANGE_MODAL = 'CHANGE_MODAL' as const;
export const CHANGE_TOP_PANEL = 'CHANGE_TOP_PANEL' as const;

export const actions = {
	changeModal: (payload: ModalState) => ({ type: CHANGE_MODAL, payload }),
	changeTopPanel: (payload: string) => ({
		type: CHANGE_TOP_PANEL,
		payload,
	}),
} as const;

