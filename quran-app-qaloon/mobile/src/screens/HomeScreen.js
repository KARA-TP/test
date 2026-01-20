import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSurahs } from '../store/slices/quranSlice';
import { theme } from '../config/theme';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { surahs } = useSelector((state) => state.quran);

  useEffect(() => {
    if (surahs.length === 0) {
      dispatch(fetchSurahs());
    }
  }, []);

  const QuickActionCard = ({ icon, title, description, onPress, color }) => (
    <TouchableOpacity 
      style={[styles.actionCard, { borderLeftColor: color }]} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={[styles.iconContainer, { backgroundColor: color + '20' }]}>
        <Ionicons name={icon} size={32} color={color} />
      </View>
      <View style={styles.actionContent}>
        <Text style={styles.actionTitle}>{title}</Text>
        <Text style={styles.actionDescription}>{description}</Text>
      </View>
      <Ionicons name="chevron-forward" size={24} color={theme.colors.textSecondary} />
    </TouchableOpacity>
  );

  const getRandomSurah = () => {
    if (surahs.length > 0) {
      const randomIndex = Math.floor(Math.random() * surahs.length);
      return surahs[randomIndex];
    }
    return null;
  };

  const handleRandomSurah = () => {
    const randomSurah = getRandomSurah();
    if (randomSurah) {
      navigation.navigate('Surah', { surahNumber: randomSurah.number });
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.appTitle}>القرآن الكريم</Text>
        <Text style={styles.appSubtitle}>برواية قالون عن نافع</Text>
        <View style={styles.decorativeLine} />
      </View>

      {/* القسم الترحيبي */}
      <View style={styles.welcomeSection}>
        <View style={styles.welcomeCard}>
          <Ionicons name="moon" size={40} color={theme.colors.secondary} />
          <Text style={styles.welcomeText}>بسم الله الرحمن الرحيم</Text>
          <Text style={styles.welcomeSubtext}>مرحباً بك في تطبيق القرآن الكريم</Text>
        </View>
      </View>

      {/* الإجراءات السريعة */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>ابدأ القراءة</Text>
        
        <QuickActionCard
          icon="book"
          title="تصفح السور"
          description="استعرض جميع سور القرآن الكريم"
          onPress={() => navigation.navigate('Surahs')}
          color={theme.colors.primary}
        />

        <QuickActionCard
          icon="shuffle"
          title="سورة عشوائية"
          description="افتح سورة عشوائية للقراءة"
          onPress={handleRandomSurah}
          color={theme.colors.secondary}
        />

        <QuickActionCard
          icon="mic"
          title="التسميع"
          description="ابدأ التسميع واختبر حفظك"
          onPress={() => navigation.navigate('Recitation')}
          color={theme.colors.accent}
        />

        <QuickActionCard
          icon="stats-chart"
          title="متابعة التقدم"
          description="تابع إنجازاتك وتقدمك في الحفظ"
          onPress={() => navigation.navigate('Progress')}
          color="#27ae60"
        />
      </View>

      {/* إحصائيات سريعة */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>إحصائيات سريعة</Text>
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Ionicons name="book-outline" size={28} color={theme.colors.primary} />
            <Text style={styles.statNumber}>{surahs.length}</Text>
            <Text style={styles.statLabel}>سورة</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="document-text-outline" size={28} color={theme.colors.secondary} />
            <Text style={styles.statNumber}>6236</Text>
            <Text style={styles.statLabel}>آية</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="layers-outline" size={28} color={theme.colors.accent} />
            <Text style={styles.statNumber}>30</Text>
            <Text style={styles.statLabel}>جزء</Text>
          </View>
        </View>
      </View>

      {/* فضاء إضافي في الأسفل */}
      <View style={styles.bottomSpacing} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    padding: theme.spacing.xl,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
  },
  appTitle: {
    fontSize: theme.fontSize.xxlarge,
    fontWeight: 'bold',
    color: theme.colors.surface,
    marginBottom: theme.spacing.xs,
  },
  appSubtitle: {
    fontSize: theme.fontSize.medium,
    color: theme.colors.surface,
    opacity: 0.9,
  },
  decorativeLine: {
    width: 60,
    height: 3,
    backgroundColor: theme.colors.surface,
    marginTop: theme.spacing.md,
    borderRadius: 2,
  },
  welcomeSection: {
    padding: theme.spacing.md,
    marginTop: -theme.spacing.lg,
  },
  welcomeCard: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.large,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  welcomeText: {
    fontSize: theme.fontSize.xlarge,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginTop: theme.spacing.md,
    textAlign: 'center',
  },
  welcomeSubtext: {
    fontSize: theme.fontSize.medium,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs,
    textAlign: 'center',
  },
  section: {
    padding: theme.spacing.md,
  },
  sectionTitle: {
    fontSize: theme.fontSize.large,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  actionCard: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    borderRadius: theme.borderRadius.medium,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    borderLeftWidth: 4,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: theme.borderRadius.medium,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  actionContent: {
    flex: 1,
  },
  actionTitle: {
    fontSize: theme.fontSize.medium,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 4,
  },
  actionDescription: {
    fontSize: theme.fontSize.small,
    color: theme.colors.textSecondary,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    marginHorizontal: theme.spacing.xs,
    borderRadius: theme.borderRadius.medium,
    alignItems: 'center',
    elevation: 2,
  },
  statNumber: {
    fontSize: theme.fontSize.xlarge,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginTop: theme.spacing.sm,
  },
  statLabel: {
    fontSize: theme.fontSize.small,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs,
  },
  bottomSpacing: {
    height: theme.spacing.xl,
  },
});

export default HomeScreen;
