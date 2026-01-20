import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

const SurahScreen = ({ route }) => {
  const { surahNumber } = route.params || {};

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>السورة {surahNumber}</Text>
      </View>
      
      <View style={styles.content}>
        {/* سيتم عرض الآيات هنا */}
        <Text style={styles.placeholder}>سيتم عرض الآيات هنا</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: '#2c3e50',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  content: {
    padding: 20,
  },
  placeholder: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'center',
  },
});

export default SurahScreen;
