// MAIN IMPORTS
import { configureStore, ThunkAction, Action } from '@reduxjs/toolkit';
import { createWrapper } from 'next-redux-wrapper';

// SLICES IMPORTS
import sliderSlice from './sliderSlice';

/* +++++++++++++++++++++++++++++++++++++++++++
  CREATING STORE
  +++++++++++++++++++++++++++++++++++++++++++ */
const makeStore = () =>
  configureStore({
    reducer: {
      [sliderSlice.name]: sliderSlice.reducer,
    },
    devTools: true,
  });

export type AppStore = ReturnType<typeof makeStore>;
export type AppState = ReturnType<AppStore['getState']>;
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  AppState,
  unknown,
  Action
>;

export const wrapper = createWrapper<AppStore>(makeStore);
