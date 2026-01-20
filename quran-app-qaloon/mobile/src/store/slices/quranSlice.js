import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  surahs: [],
  currentSurah: null,
  currentAyah: null,
  loading: false,
  error: null,
};

const quranSlice = createSlice({
  name: 'quran',
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setSurahs: (state, action) => {
      state.surahs = action.payload;
    },
    setCurrentSurah: (state, action) => {
      state.currentSurah = action.payload;
    },
    setCurrentAyah: (state, action) => {
      state.currentAyah = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const {
  setLoading,
  setSurahs,
  setCurrentSurah,
  setCurrentAyah,
  setError,
} = quranSlice.actions;

export default quranSlice.reducer;
