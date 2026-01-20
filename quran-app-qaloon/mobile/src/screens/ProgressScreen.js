import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../config/theme';

const ProgressScreen = () => {
  const ProgressCard = ({ icon, title, value, total, color }) => (
    <View style={styles.progressCard}>
      <View style={[styles.iconContainer, { backgroundColor: color + '20' }]}>
        <Ionicons name={icon} size={32} color={color} />
      </View>
      <View style={styles.progressInfo}>
        <Text style={styles.progressTitle}>{title}</Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${(value / total) * 100}%`, backgroundColor: color }]} />
        </View>
        <Text style={styles.progressText}>{value} من {total}</Text>
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="trophy" size={64} color={theme.colors.secondary} />
        <Text style={styles.headerTitle}>إنجازاتك</Text>
        <Text style={styles.headerSubtitle}>استمر في التقدم</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>التقدم الحالي</Text>
        
        <ProgressCard
          icon="book"
          title="السور المحفوظة"
          value={0}
          total={114}
          color={theme.colors.primary}
        />
        
        <ProgressCard
          icon="document-text"
          title="الآيات المحفوظة"
          value={0}
          total={6236}
          color={theme.colors.secondary}
        />
        
        <ProgressCard
          icon="layers"
          title="الأجزاء المكتملة"
          value={0}
          total={30}
          color={theme.colors.accent}
        />

        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>إحصائيات إضافية</Text>
          
          <View style={styles.statRow}>
            <View style={styles.statItem}>
              <Ionicons name="time" size={24} color={theme.colors.primary} />
              <Text style={styles.statValue}>0</Text>
              <Text style={styles.statLabel}>ساعات التسميع</Text>
            </View>
            
            <View style={styles.statItem}>
              <Ionicons name="calendar" size={24} color={theme.colors.secondary} />
              <Text style={styles.statValue}>0</Text>
              <Text style={styles.statLabel}>أيام متواصلة</Text>
            </View>
            
            <View style={styles.statItem}>
              <Ionicons name="star" size={24} color="#f39c12" />
              <Text style={styles.statValue}>0</Text>
              <Text style={styles.statLabel}>النقاط</Text>
            </View>
          </View>
        </View>

        <View style={styles.comingSoon}>
          <Ionicons name="construct" size={48} color={theme.colors.textSecondary} />
          <Text style={styles.comingSoonText}>ميزة التقدم قيد التطوير</Text>
          <Text style={styles.comingSoonSubtext}>سيتم إضافة تتبع كامل للتقدم قريباً</Text>
        </View>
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
    padding: theme.spacing.xl,
    backgroundColor: theme.colors.surface,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  headerTitle: {
    fontSize: theme.fontSize.xxlarge,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginTop: theme.spacing.md,
  },
  headerSubtitle: {
    fontSize: theme.fontSize.medium,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs,
  },
  content: {
    padding: theme.spacing.md,
  },
  sectionTitle: {
    fontSize: theme.fontSize.large,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
    marginTop: theme.spacing.md,
  },
  progressCard: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    borderRadius: theme.borderRadius.medium,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: theme.borderRadius.medium,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  progressInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  progressTitle: {
    fontSize: theme.fontSize.medium,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  progressBar: {
    height: 8,
    backgroundColor: theme.colors.border,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: theme.spacing.xs,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressText: {
    fontSize: theme.fontSize.small,
    color: theme.colors.textSecondary,
  },
  statsSection: {
    marginTop: theme.spacing.md,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    marginHorizontal: theme.spacing.xs,
    borderRadius: theme.borderRadius.medium,
    alignItems: 'center',
    elevation: 2,
  },
  statValue: {
    fontSize: theme.fontSize.xlarge,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginTop: theme.spacing.sm,
  },
  statLabel: {
    fontSize: theme.fontSize.small,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs,
    textAlign: 'center',
  },
  comingSoon: {
    alignItems: 'center',
    padding: theme.spacing.xl,
    marginTop: theme.spacing.lg,
  },
  comingSoonText: {
    fontSize: theme.fontSize.large,
    fontWeight: 'bold',
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.md,
    textAlign: 'center',
  },
  comingSoonSubtext: {
    fontSize: theme.fontSize.small,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs,
    textAlign: 'center',
  },
});

export default ProgressScreen;
