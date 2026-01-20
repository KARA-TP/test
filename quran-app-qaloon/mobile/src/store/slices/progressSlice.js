import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  readingProgress: {},
  memorizationProgress: {},
  stats: {
    totalAyahsRead: 0,
    totalSurahsCompleted: 0,
    currentStreak: 0,
  },
};

const progressSlice = createSlice({
  name: 'progress',
  initialState,
  reducers: {
    updateReadingProgress: (state, action) => {
      const { surahNumber, ayahNumber } = action.payload;
      if (!state.readingProgress[surahNumber]) {
        state.readingProgress[surahNumber] = [];
      }
      if (!state.readingProgress[surahNumber].includes(ayahNumber)) {
        state.readingProgress[surahNumber].push(ayahNumber);
        state.stats.totalAyahsRead += 1;
      }
    },
    updateMemorizationProgress: (state, action) => {
      const { surahNumber, ayahNumber, status } = action.payload;
      if (!state.memorizationProgress[surahNumber]) {
        state.memorizationProgress[surahNumber] = {};
      }
      state.memorizationProgress[surahNumber][ayahNumber] = status;
    },
    updateStats: (state, action) => {
      state.stats = { ...state.stats, ...action.payload };
    },
  },
});

export const {
  updateReadingProgress,
  updateMemorizationProgress,
  updateStats,
} = progressSlice.actions;

export default progressSlice.reducer;
