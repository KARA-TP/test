import axios from 'axios';
import { API_ENDPOINTS } from '../config/api';

export const quranService = {
  // الحصول على قائمة السور
  getSurahs: async () => {
    try {
      const response = await axios.get(API_ENDPOINTS.SURAHS);
      return response.data;
    } catch (error) {
      console.error('Error fetching surahs:', error);
      throw error;
    }
  },

  // الحصول على سورة محددة
  getSurah: async (surahNumber) => {
    try {
      const response = await axios.get(API_ENDPOINTS.SURAH(surahNumber));
      return response.data;
    } catch (error) {
      console.error('Error fetching surah:', error);
      throw error;
    }
  },

  // البحث في القرآن
  search: async (query) => {
    try {
      const response = await axios.get(API_ENDPOINTS.SEARCH, {
        params: { q: query },
      });
      return response.data;
    } catch (error) {
      console.error('Error searching:', error);
      throw error;
    }
  },
};
