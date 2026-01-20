import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../config/theme';

const RecitationScreen = ({ route }) => {
  const { surahNumber } = route.params || {};
  const [isRecording, setIsRecording] = useState(false);

  const handleStartRecording = () => {
    setIsRecording(true);
    // سيتم إضافة منطق التسجيل هنا
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    // سيتم إضافة منطق إيقاف التسجيل هنا
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Ionicons 
          name="mic-circle" 
          size={100} 
          color={isRecording ? theme.colors.accent : theme.colors.primary} 
        />
        <Text style={styles.title}>التسميع</Text>
        <Text style={styles.subtitle}>
          {surahNumber ? `السورة رقم ${surahNumber}` : 'اختر سورة للتسميع'}
        </Text>
      </View>

      <View style={styles.content}>
        {/* حالة الميكروفون */}
        <View style={styles.statusCard}>
          <View style={[styles.statusIndicator, { backgroundColor: isRecording ? theme.colors.accent : theme.colors.textSecondary }]} />
          <Text style={styles.statusText}>
            {isRecording ? 'جاري التسجيل...' : 'غير نشط'}
          </Text>
        </View>

        {/* زر التسجيل */}
        <View style={styles.recordButtonContainer}>
          <TouchableOpacity
            style={[styles.recordButton, isRecording && styles.recordButtonActive]}
            onPress={isRecording ? handleStopRecording : handleStartRecording}
            activeOpacity={0.8}
          >
            <Ionicons 
              name={isRecording ? 'stop' : 'mic'} 
              size={48} 
              color={theme.colors.surface} 
            />
          </TouchableOpacity>
          <Text style={styles.recordButtonText}>
            {isRecording ? 'إيقاف التسجيل' : 'ابدأ التسميع'}
          </Text>
        </View>

        {/* معلومات */}
        <View style={styles.infoSection}>
          <View style={styles.infoCard}>
            <Ionicons name="information-circle" size={32} color={theme.colors.secondary} />
            <Text style={styles.infoTitle}>كيف تستخدم التسميع؟</Text>
            <Text style={styles.infoText}>
              1. اضغط على زر الميكروفون للبدء{'\n'}
              2. اتل الآيات بوضوح{'\n'}
              3. سيتم تقييم تلاوتك تلقائياً{'\n'}
              4. ستحصل على تقرير مفصل
            </Text>
          </View>

          <View style={styles.featureCard}>
            <Ionicons name="construct" size={48} color={theme.colors.textSecondary} />
            <Text style={styles.featureTitle}>الميزة قيد التطوير</Text>
            <Text style={styles.featureText}>
              نعمل على تطوير نظام ذكاء اصطناعي متقدم لتقييم تلاوتك برواية قالون
            </Text>
          </View>

          {/* الميزات القادمة */}
          <View style={styles.featuresSection}>
            <Text style={styles.sectionTitle}>الميزات القادمة</Text>
            
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={24} color={theme.colors.secondary} />
              <View style={styles.featureItemContent}>
                <Text style={styles.featureItemTitle}>تقييم فوري</Text>
                <Text style={styles.featureItemText}>تقييم دقيق لمخارج الحروف والأحكام</Text>
              </View>
            </View>

            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={24} color={theme.colors.secondary} />
              <View style={styles.featureItemContent}>
                <Text style={styles.featureItemTitle}>تصحيح الأخطاء</Text>
                <Text style={styles.featureItemText}>اكتشاف وتصحيح الأخطاء في التلاوة</Text>
              </View>
            </View>

            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={24} color={theme.colors.secondary} />
              <View style={styles.featureItemContent}>
                <Text style={styles.featureItemTitle}>تقارير مفصلة</Text>
                <Text style={styles.featureItemText}>احصل على تقارير شاملة عن أدائك</Text>
              </View>
            </View>

            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={24} color={theme.colors.secondary} />
              <View style={styles.featureItemContent}>
                <Text style={styles.featureItemTitle}>متابعة التقدم</Text>
                <Text style={styles.featureItemText}>تتبع تحسنك مع مرور الوقت</Text>
              </View>
            </View>
          </View>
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
  title: {
    fontSize: theme.fontSize.xxlarge,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginTop: theme.spacing.md,
  },
  subtitle: {
    fontSize: theme.fontSize.medium,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs,
  },
  content: {
    padding: theme.spacing.md,
  },
  statusCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.medium,
    marginBottom: theme.spacing.lg,
    elevation: 2,
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: theme.spacing.sm,
  },
  statusText: {
    fontSize: theme.fontSize.medium,
    color: theme.colors.text,
    fontWeight: '600',
  },
  recordButtonContainer: {
    alignItems: 'center',
    marginVertical: theme.spacing.xl,
  },
  recordButton: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  recordButtonActive: {
    backgroundColor: theme.colors.accent,
  },
  recordButtonText: {
    fontSize: theme.fontSize.large,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginTop: theme.spacing.md,
  },
  infoSection: {
    marginTop: theme.spacing.lg,
  },
  infoCard: {
    backgroundColor: theme.colors.secondary + '15',
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.medium,
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  infoTitle: {
    fontSize: theme.fontSize.large,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginTop: theme.spacing.sm,
    marginBottom: theme.spacing.sm,
  },
  infoText: {
    fontSize: theme.fontSize.medium,
    color: theme.colors.text,
    textAlign: 'center',
    lineHeight: 24,
  },
  featureCard: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.xl,
    borderRadius: theme.borderRadius.medium,
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
    elevation: 2,
  },
  featureTitle: {
    fontSize: theme.fontSize.large,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.sm,
  },
  featureText: {
    fontSize: theme.fontSize.medium,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  featuresSection: {
    marginTop: theme.spacing.md,
  },
  sectionTitle: {
    fontSize: theme.fontSize.large,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  featureItem: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    borderRadius: theme.borderRadius.medium,
    elevation: 1,
  },
  featureItemContent: {
    flex: 1,
    marginLeft: theme.spacing.md,
  },
  featureItemTitle: {
    fontSize: theme.fontSize.medium,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 4,
  },
  featureItemText: {
    fontSize: theme.fontSize.small,
    color: theme.colors.textSecondary,
  },
});

export default RecitationScreen;
