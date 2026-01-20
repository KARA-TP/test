import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { quranService } from '../../services/quranService';

// Async thunks
export const fetchSurahs = createAsyncThunk(
  'quran/fetchSurahs',
  async (_, { rejectWithValue }) => {
    try {
      const data = await quranService.getSurahs();
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchSurah = createAsyncThunk(
  'quran/fetchSurah',
  async (surahNumber, { rejectWithValue }) => {
    try {
      const data = await quranService.getSurah(surahNumber);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const searchQuran = createAsyncThunk(
  'quran/search',
  async (query, { rejectWithValue }) => {
    try {
      const data = await quranService.search(query);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const initialState = {
  surahs: [],
  currentSurah: null,
  currentAyah: null,
  searchResults: [],
  loading: false,
  error: null,
};

const quranSlice = createSlice({
  name: 'quran',
  initialState,
  reducers: {
    setCurrentAyah: (state, action) => {
      state.currentAyah = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    clearSearchResults: (state) => {
      state.searchResults = [];
    },
  },
  extraReducers: (builder) => {
    // Fetch Surahs
    builder
      .addCase(fetchSurahs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSurahs.fulfilled, (state, action) => {
        state.loading = false;
        state.surahs = action.payload;
      })
      .addCase(fetchSurahs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Fetch Surah
    builder
      .addCase(fetchSurah.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSurah.fulfilled, (state, action) => {
        state.loading = false;
        state.currentSurah = action.payload;
      })
      .addCase(fetchSurah.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Search
    builder
      .addCase(searchQuran.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchQuran.fulfilled, (state, action) => {
        state.loading = false;
        state.searchResults = action.payload;
      })
      .addCase(searchQuran.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setCurrentAyah, clearError, clearSearchResults } = quranSlice.actions;

export default quranSlice.reducer;
