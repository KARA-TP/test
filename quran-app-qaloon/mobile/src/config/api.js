import Constants from 'expo-constants';
import { Platform } from 'react-native';

// ⚠️ هام: قم بتغيير YOUR_COMPUTER_IP إلى IP الكمبيوتر الخاص بك
// للحصول على IP:
// - Windows: افتح CMD واكتب: ipconfig
//   ابحث عن "IPv4 Address" تحت WiFi adapter
// - Mac/Linux: افتح Terminal واكتب: ifconfig | grep "inet "
//   ابحث عن عنوان يبدأ بـ 192.168.x.x

const YOUR_COMPUTER_IP = '192.168.1.100'; // 🔴 غيّر هذا الرقم فقط!

// الحصول على الـ IP المحلي للجهاز
const getApiUrl = () => {
  // في حالة الإنتاج، استخدم رابط API الفعلي
  if (Constants.manifest?.releaseChannel) {
    return 'https://your-production-api.com';
  }

  // في حالة التطوير
  // إذا كنت تستخدم محاكي Android، استخدم 10.0.2.2
  if (Platform.OS === 'android' && !Constants.isDevice) {
    return 'http://10.0.2.2:3000';
  }

  // للأجهزة الحقيقية (هاتفك مع Expo Go)
  return `http://${YOUR_COMPUTER_IP}:3000`;
};

export const API_BASE_URL = getApiUrl();
export const API_ENDPOINTS = {
  SURAHS: `${API_BASE_URL}/api/quran/surahs`,
  SURAH: (number) => `${API_BASE_URL}/api/quran/surahs/${number}`,
  SEARCH: `${API_BASE_URL}/api/quran/search`,
};
