import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { WgbRegion } from '@wgb/utilities';

interface UiState {
  isNavCollapsed: boolean;
  region: WgbRegion;
}

const initialState: UiState = {
  isNavCollapsed: false,
  region: 'us',
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleNav(state) {
      state.isNavCollapsed = !state.isNavCollapsed;
    },
    setRegion(state, action: PayloadAction<WgbRegion>) {
      state.region = action.payload;
    },
  },
});

export const { toggleNav, setRegion } = uiSlice.actions;
export const uiReducer = uiSlice.reducer;
