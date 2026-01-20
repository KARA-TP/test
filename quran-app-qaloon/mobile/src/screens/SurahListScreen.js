import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

const SurahListScreen = ({ navigation }) => {
  // سيتم جلب البيانات من الـ store لاحقاً
  const surahs = [];

  const renderSurah = ({ item }) => (
    <View style={styles.surahCard}>
      <Text style={styles.surahNumber}>{item.number}</Text>
      <View style={styles.surahInfo}>
        <Text style={styles.surahName}>{item.name}</Text>
        <Text style={styles.ayahCount}>{item.numberOfAyahs} آية</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={surahs}
        renderItem={renderSurah}
        keyExtractor={(item) => item.number.toString()}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  list: {
    padding: 10,
  },
  surahCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  surahNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginRight: 15,
  },
  surahInfo: {
    flex: 1,
  },
  surahName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  ayahCount: {
    fontSize: 14,
    color: '#7f8c8d',
  },
});

export default SurahListScreen;
