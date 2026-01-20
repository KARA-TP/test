import { configureStore } from '@reduxjs/toolkit';
import audioReducer from './slices/audioSlice';
import quranReducer from './slices/quranSlice';
import progressReducer from './slices/progressSlice';

export const store = configureStore({
  reducer: {
    audio: audioReducer,
    quran: quranReducer,
    progress: progressReducer,
  },
});
