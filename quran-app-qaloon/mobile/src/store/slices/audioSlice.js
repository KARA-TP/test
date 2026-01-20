import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isPlaying: false,
  currentSurah: null,
  currentAyah: null,
  playbackRate: 1.0,
  volume: 1.0,
  currentTime: 0,
  duration: 0,
};

const audioSlice = createSlice({
  name: 'audio',
  initialState,
  reducers: {
    play: (state) => {
      state.isPlaying = true;
    },
    pause: (state) => {
      state.isPlaying = false;
    },
    setCurrentSurah: (state, action) => {
      state.currentSurah = action.payload;
    },
    setCurrentAyah: (state, action) => {
      state.currentAyah = action.payload;
    },
    setPlaybackRate: (state, action) => {
      state.playbackRate = action.payload;
    },
    setVolume: (state, action) => {
      state.volume = action.payload;
    },
    setCurrentTime: (state, action) => {
      state.currentTime = action.payload;
    },
    setDuration: (state, action) => {
      state.duration = action.payload;
    },
  },
});

export const {
  play,
  pause,
  setCurrentSurah,
  setCurrentAyah,
  setPlaybackRate,
  setVolume,
  setCurrentTime,
  setDuration,
} = audioSlice.actions;

export default audioSlice.reducer;
