import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { WgbRegion, Locale } from '@wgb/utilities';

interface UiState {
  isNavCollapsed: boolean;
  region: WgbRegion;
  locale: Locale;
}

const initialState: UiState = {
  isNavCollapsed: false,
  region: 'us',
  locale: 'en',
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
    setLocale(state, action: PayloadAction<Locale>) {
      state.locale = action.payload;
    },
  },
});

export const { toggleNav, setRegion, setLocale } = uiSlice.actions;
export const uiReducer = uiSlice.reducer;
