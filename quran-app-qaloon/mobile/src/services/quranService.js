import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api';

export const quranService = {
  // الحصول على قائمة السور
  getSurahs: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/quran/surahs`);
      return response.data;
    } catch (error) {
      console.error('Error fetching surahs:', error);
      throw error;
    }
  },

  // الحصول على سورة محددة
  getSurah: async (surahNumber) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/quran/surahs/${surahNumber}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching surah:', error);
      throw error;
    }
  },

  // البحث في القرآن
  search: async (query) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/quran/search`, {
        params: { q: query },
      });
      return response.data;
    } catch (error) {
      console.error('Error searching:', error);
      throw error;
    }
  },
};
