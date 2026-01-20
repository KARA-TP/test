import React, { useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSurahs } from '../store/slices/quranSlice';
import { theme } from '../config/theme';
import { Ionicons } from '@expo/vector-icons';

const SurahListScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { surahs, loading, error } = useSelector((state) => state.quran);

  useEffect(() => {
    loadSurahs();
  }, []);

  const loadSurahs = () => {
    dispatch(fetchSurahs());
  };

  const handleSurahPress = (surah) => {
    navigation.navigate('Surah', { surahNumber: surah.number });
  };

  const renderSurah = ({ item }) => (
    <TouchableOpacity 
      style={styles.surahCard}
      onPress={() => handleSurahPress(item)}
      activeOpacity={0.7}
    >
      <View style={styles.surahNumber}>
        <Text style={styles.surahNumberText}>{item.number}</Text>
      </View>
      <View style={styles.surahInfo}>
        <Text style={styles.surahName}>{item.name}</Text>
        <Text style={styles.surahNameArabic}>{item.arabicName || item.name}</Text>
        <Text style={styles.ayahCount}>{item.numberOfAyahs || 0} آية</Text>
      </View>
      <Ionicons name="chevron-forward" size={24} color={theme.colors.textSecondary} />
    </TouchableOpacity>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="book-outline" size={64} color={theme.colors.textSecondary} />
      <Text style={styles.emptyText}>لا توجد سور متاحة</Text>
      <TouchableOpacity style={styles.retryButton} onPress={loadSurahs}>
        <Text style={styles.retryButtonText}>إعادة المحاولة</Text>
      </TouchableOpacity>
    </View>
  );

  const renderError = () => (
    <View style={styles.errorContainer}>
      <Ionicons name="alert-circle-outline" size={64} color={theme.colors.accent} />
      <Text style={styles.errorText}>حدث خطأ أثناء تحميل السور</Text>
      <Text style={styles.errorMessage}>{error?.message || error?.toString() || 'خطأ غير معروف'}</Text>
      <TouchableOpacity style={styles.retryButton} onPress={loadSurahs}>
        <Text style={styles.retryButtonText}>إعادة المحاولة</Text>
      </TouchableOpacity>
    </View>
  );

  if (loading && surahs.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={styles.loadingText}>جاري تحميل السور...</Text>
      </View>
    );
  }

  if (error && surahs.length === 0) {
    return renderError();
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={surahs}
        renderItem={renderSurah}
        keyExtractor={(item) => item.number?.toString() || item.id?.toString()}
        contentContainerStyle={[styles.list, surahs.length === 0 && styles.listEmpty]}
        ListEmptyComponent={renderEmpty}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={loadSurahs}
            colors={[theme.colors.primary]}
          />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  list: {
    padding: theme.spacing.md,
  },
  listEmpty: {
    flex: 1,
  },
  surahCard: {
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
  },
  surahNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  surahNumberText: {
    fontSize: theme.fontSize.medium,
    fontWeight: 'bold',
    color: theme.colors.surface,
  },
  surahInfo: {
    flex: 1,
  },
  surahName: {
    fontSize: theme.fontSize.large,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 2,
  },
  surahNameArabic: {
    fontSize: theme.fontSize.medium,
    color: theme.colors.text,
    marginBottom: 4,
    writingDirection: 'rtl',
  },
  ayahCount: {
    fontSize: theme.fontSize.small,
    color: theme.colors.textSecondary,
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
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.xl,
  },
  emptyText: {
    marginTop: theme.spacing.md,
    fontSize: theme.fontSize.large,
    color: theme.colors.textSecondary,
    textAlign: 'center',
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
});

export default SurahListScreen;
