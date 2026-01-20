import Constants from 'expo-constants';
import { Platform } from 'react-native';

// الحصول على الـ IP المحلي للجهاز
const getApiUrl = () => {
  // في حالة الإنتاج، استخدم رابط API الفعلي
  if (Constants.manifest?.releaseChannel) {
    return 'https://your-production-api.com';
  }

  // في حالة التطوير
  // إذا كنت تستخدم Expo Go على جهاز حقيقي، استخدم IP الكمبيوتر
  // إذا كنت تستخدم محاكي Android، استخدم 10.0.2.2
  // إذا كنت تستخدم محاكي iOS، استخدم localhost

  if (Platform.OS === 'android' && !Constants.isDevice) {
    return 'http://10.0.2.2:3000';
  }

  // للأجهزة الحقيقية أو عند استخدام Expo Go
  // يجب تغيير هذا الـ IP إلى IP الكمبيوتر المحلي
  // يمكنك العثور على IP الخاص بك عن طريق تشغيل:
  // - Windows: ipconfig
  // - Mac/Linux: ifconfig أو ip addr
  return 'http://192.168.1.100:3000'; // غير هذا إلى IP الكمبيوتر الخاص بك
};

export const API_BASE_URL = getApiUrl();
export const API_ENDPOINTS = {
  SURAHS: `${API_BASE_URL}/api/quran/surahs`,
  SURAH: (number) => `${API_BASE_URL}/api/quran/surahs/${number}`,
  SEARCH: `${API_BASE_URL}/api/quran/search`,
};
