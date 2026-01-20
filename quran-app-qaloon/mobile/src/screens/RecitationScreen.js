import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const RecitationScreen = ({ route }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>شاشة التلاوة</Text>
      <Text style={styles.subtitle}>سيتم إضافة ميزات التلاوة والتقييم هنا</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'center',
  },
});

export default RecitationScreen;
