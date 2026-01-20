import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../config/theme';

const SettingsScreen = () => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);

  const SettingItem = ({ icon, title, subtitle, onPress, rightComponent }) => (
    <TouchableOpacity 
      style={styles.settingItem}
      onPress={onPress}
      disabled={!onPress}
      activeOpacity={0.7}
    >
      <View style={styles.iconContainer}>
        <Ionicons name={icon} size={24} color={theme.colors.primary} />
      </View>
      <View style={styles.settingContent}>
        <Text style={styles.settingTitle}>{title}</Text>
        {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
      </View>
      {rightComponent || <Ionicons name="chevron-forward" size={24} color={theme.colors.textSecondary} />}
    </TouchableOpacity>
  );

  const SettingSection = ({ title, children }) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      {/* الإعدادات العامة */}
      <SettingSection title="الإعدادات العامة">
        <SettingItem
          icon="notifications"
          title="الإشعارات"
          subtitle="تلقي إشعارات التذكير"
          rightComponent={
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: theme.colors.border, true: theme.colors.secondary }}
              thumbColor={notifications ? theme.colors.primary : theme.colors.textSecondary}
            />
          }
        />
        
        <SettingItem
          icon="moon"
          title="الوضع الليلي"
          subtitle="قيد التطوير"
          rightComponent={
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: theme.colors.border, true: theme.colors.secondary }}
              thumbColor={darkMode ? theme.colors.primary : theme.colors.textSecondary}
              disabled={true}
            />
          }
        />
      </SettingSection>

      {/* إعدادات القراءة */}
      <SettingSection title="إعدادات القراءة">
        <SettingItem
          icon="text"
          title="حجم الخط"
          subtitle="تخصيص حجم النص"
          onPress={() => {}}
        />
        
        <SettingItem
          icon="color-palette"
          title="المظهر"
          subtitle="تغيير ألوان التطبيق"
          onPress={() => {}}
        />
      </SettingSection>

      {/* إعدادات التسميع */}
      <SettingSection title="إعدادات التسميع">
        <SettingItem
          icon="play-circle"
          title="التشغيل التلقائي"
          subtitle="قيد التطوير"
          rightComponent={
            <Switch
              value={autoPlay}
              onValueChange={setAutoPlay}
              trackColor={{ false: theme.colors.border, true: theme.colors.secondary }}
              thumbColor={autoPlay ? theme.colors.primary : theme.colors.textSecondary}
              disabled={true}
            />
          }
        />
        
        <SettingItem
          icon="volume-high"
          title="جودة الصوت"
          subtitle="عالية"
          onPress={() => {}}
        />
      </SettingSection>

      {/* حول التطبيق */}
      <SettingSection title="حول التطبيق">
        <SettingItem
          icon="information-circle"
          title="عن التطبيق"
          subtitle="الإصدار 1.0.0"
          onPress={() => {}}
        />
        
        <SettingItem
          icon="document-text"
          title="شروط الاستخدام"
          onPress={() => {}}
        />
        
        <SettingItem
          icon="shield-checkmark"
          title="سياسة الخصوصية"
          onPress={() => {}}
        />
        
        <SettingItem
          icon="star"
          title="قيّم التطبيق"
          onPress={() => {}}
        />
      </SettingSection>

      {/* الدعم */}
      <SettingSection title="الدعم والمساعدة">
        <SettingItem
          icon="help-circle"
          title="المساعدة"
          onPress={() => {}}
        />
        
        <SettingItem
          icon="mail"
          title="تواصل معنا"
          subtitle="support@quranapp.com"
          onPress={() => {}}
        />
      </SettingSection>

      <View style={styles.footer}>
        <Text style={styles.footerText}>تطبيق القرآن برواية قالون</Text>
        <Text style={styles.footerSubtext}>الإصدار 1.0.0 • 2024</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  section: {
    marginTop: theme.spacing.md,
  },
  sectionTitle: {
    fontSize: theme.fontSize.small,
    fontWeight: 'bold',
    color: theme.colors.textSecondary,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  settingItem: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: theme.fontSize.medium,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: theme.fontSize.small,
    color: theme.colors.textSecondary,
  },
  footer: {
    padding: theme.spacing.xl,
    alignItems: 'center',
    marginTop: theme.spacing.lg,
  },
  footerText: {
    fontSize: theme.fontSize.medium,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  footerSubtext: {
    fontSize: theme.fontSize.small,
    color: theme.colors.textSecondary,
  },
});

export default SettingsScreen;
