// MAIN IMPORTS
import { createSlice } from '@reduxjs/toolkit';
import { AppState } from './index';
import { HYDRATE } from 'next-redux-wrapper';

// INITIALIZING STATE
export interface SliderState {
  sliderState: boolean;
}
const initialState: SliderState = {
  sliderState: false,
};

/* +++++++++++++++++++++++++++++++++++++++++++
  SLICE
  +++++++++++++++++++++++++++++++++++++++++++ */
const sliderSlice = createSlice({
  name: 'slider',
  initialState,
  reducers: {
    setSliderState(state, action) {
      state.sliderState = action.payload;
    },
  },
  // Special reducer for hydrating the state. Special case for next-redux-wrapper
  extraReducers: {
    [HYDRATE]: (state, action) => {
      return {
        ...state,
        ...action.payload.slider,
      };
    },
  },
});

export const { setSliderState } = sliderSlice.actions;

export const selectSliderState = (state: AppState) => state.slider.sliderState;

export default sliderSlice;
