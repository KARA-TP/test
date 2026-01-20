import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSurah } from '../store/slices/quranSlice';
import { theme } from '../config/theme';
import { Ionicons } from '@expo/vector-icons';

const SurahScreen = ({ route, navigation }) => {
  const { surahNumber } = route.params || {};
  const dispatch = useDispatch();
  const { currentSurah, loading, error } = useSelector((state) => state.quran);

  useEffect(() => {
    if (surahNumber) {
      dispatch(fetchSurah(surahNumber));
    }
  }, [surahNumber]);

  const handleRetry = () => {
    if (surahNumber) {
      dispatch(fetchSurah(surahNumber));
    }
  };

  const renderAyah = (ayah, index) => (
    <TouchableOpacity
      key={index}
      style={styles.ayahCard}
      activeOpacity={0.7}
      onPress={() => {
        // يمكن إضافة وظيفة للاستماع للآية
      }}
    >
      <View style={styles.ayahNumberContainer}>
        <Text style={styles.ayahNumber}>{index + 1}</Text>
      </View>
      <Text style={styles.ayahText}>{ayah.text || ayah}</Text>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={styles.loadingText}>جاري تحميل السورة...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Ionicons name="alert-circle-outline" size={64} color={theme.colors.accent} />
        <Text style={styles.errorText}>حدث خطأ أثناء تحميل السورة</Text>
        <Text style={styles.errorMessage}>{error?.message || error?.toString() || 'خطأ غير معروف'}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={handleRetry}>
          <Text style={styles.retryButtonText}>إعادة المحاولة</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!currentSurah) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="book-outline" size={64} color={theme.colors.textSecondary} />
        <Text style={styles.emptyText}>لم يتم العثور على السورة</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{currentSurah.name || `السورة ${surahNumber}`}</Text>
        <Text style={styles.subtitle}>
          {currentSurah.numberOfAyahs || 0} آية • {currentSurah.revelationType || 'مكية'}
        </Text>
      </View>

      {/* البسملة */}
      {currentSurah.number !== 1 && currentSurah.number !== 9 && (
        <View style={styles.basmalaContainer}>
          <Text style={styles.basmalaText}>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</Text>
        </View>
      )}

      <View style={styles.content}>
        {currentSurah.ayahs && currentSurah.ayahs.length > 0 ? (
          currentSurah.ayahs.map((ayah, index) => renderAyah(ayah, index))
        ) : (
          <View style={styles.placeholderContainer}>
            <Text style={styles.placeholder}>لا توجد آيات متاحة</Text>
          </View>
        )}
      </View>

      {/* أزرار الإجراءات */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => navigation.navigate('Recitation', { surahNumber })}
        >
          <Ionicons name="mic" size={24} color={theme.colors.surface} />
          <Text style={styles.actionButtonText}>تسميع</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
  },
  title: {
    fontSize: theme.fontSize.xxlarge,
    fontWeight: 'bold',
    color: theme.colors.surface,
    marginBottom: theme.spacing.xs,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: theme.fontSize.medium,
    color: theme.colors.surface,
    opacity: 0.9,
  },
  basmalaContainer: {
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.surface,
    marginHorizontal: theme.spacing.md,
    marginTop: theme.spacing.md,
    borderRadius: theme.borderRadius.medium,
    elevation: 2,
  },
  basmalaText: {
    fontSize: theme.fontSize.xlarge,
    color: theme.colors.primary,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  content: {
    padding: theme.spacing.md,
  },
  ayahCard: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    borderRadius: theme.borderRadius.medium,
    flexDirection: 'row',
    alignItems: 'flex-start',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
  },
  ayahNumberContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.sm,
  },
  ayahNumber: {
    fontSize: theme.fontSize.small,
    fontWeight: 'bold',
    color: theme.colors.surface,
  },
  ayahText: {
    flex: 1,
    fontSize: theme.fontSize.large,
    color: theme.colors.text,
    lineHeight: 32,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  actionsContainer: {
    flexDirection: 'row',
    padding: theme.spacing.md,
    justifyContent: 'center',
  },
  actionButton: {
    backgroundColor: theme.colors.secondary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.medium,
    elevation: 3,
  },
  actionButtonText: {
    color: theme.colors.surface,
    fontSize: theme.fontSize.medium,
    fontWeight: 'bold',
    marginLeft: theme.spacing.sm,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
  },
  loadingText: {
    marginTop: theme.spacing.md,
    fontSize: theme.fontSize.medium,
    color: theme.colors.textSecondary,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.xl,
    backgroundColor: theme.colors.background,
  },
  errorText: {
    marginTop: theme.spacing.md,
    fontSize: theme.fontSize.large,
    color: theme.colors.accent,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  errorMessage: {
    marginTop: theme.spacing.sm,
    fontSize: theme.fontSize.small,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  retryButton: {
    marginTop: theme.spacing.lg,
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.medium,
  },
  retryButtonText: {
    color: theme.colors.surface,
    fontSize: theme.fontSize.medium,
    fontWeight: 'bold',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.xl,
    backgroundColor: theme.colors.background,
  },
  emptyText: {
    marginTop: theme.spacing.md,
    fontSize: theme.fontSize.large,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  placeholderContainer: {
    padding: theme.spacing.xl,
    alignItems: 'center',
  },
  placeholder: {
    fontSize: theme.fontSize.medium,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
});

export default SurahScreen;
