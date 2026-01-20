import Sound from 'react-native-sound';

Sound.setCategory('Playback');

export const audioService = {
  currentSound: null,

  // تشغيل سورة
  playSurah: async (surahNumber) => {
    try {
      // إيقاف الصوت الحالي إن وجد
      if (audioService.currentSound) {
        audioService.currentSound.stop();
        audioService.currentSound.release();
      }

      // تحميل وتشغيل الصوت الجديد
      const sound = new Sound(
        `surah_${surahNumber}.mp3`,
        Sound.MAIN_BUNDLE,
        (error) => {
          if (error) {
            console.error('Error loading sound:', error);
            return;
          }
          sound.play();
        }
      );

      audioService.currentSound = sound;
      return sound;
    } catch (error) {
      console.error('Error playing surah:', error);
      throw error;
    }
  },

  // إيقاف الصوت
  stop: () => {
    if (audioService.currentSound) {
      audioService.currentSound.stop();
      audioService.currentSound.release();
      audioService.currentSound = null;
    }
  },

  // إيقاف مؤقت
  pause: () => {
    if (audioService.currentSound) {
      audioService.currentSound.pause();
    }
  },

  // استئناف
  resume: () => {
    if (audioService.currentSound) {
      audioService.currentSound.play();
    }
  },

  // تعيين السرعة
  setPlaybackRate: (rate) => {
    if (audioService.currentSound) {
      audioService.currentSound.setSpeed(rate);
    }
  },
};
