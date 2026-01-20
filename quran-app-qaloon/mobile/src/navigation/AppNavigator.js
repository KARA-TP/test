import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Screens (سيتم إنشاؤها لاحقاً)
import HomeScreen from '../screens/HomeScreen';
import SurahListScreen from '../screens/SurahListScreen';
import SurahScreen from '../screens/SurahScreen';
import RecitationScreen from '../screens/RecitationScreen';
import ProgressScreen from '../screens/ProgressScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const MainTabs = () => {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'الرئيسية' }} />
      <Tab.Screen name="Surahs" component={SurahListScreen} options={{ title: 'السور' }} />
      <Tab.Screen name="Progress" component={ProgressScreen} options={{ title: 'التقدم' }} />
      <Tab.Screen name="Settings" component={SettingsScreen} options={{ title: 'الإعدادات' }} />
    </Tab.Navigator>
  );
};

const AppNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="MainTabs" 
        component={MainTabs} 
        options={{ headerShown: false }} 
      />
      <Stack.Screen 
        name="Surah" 
        component={SurahScreen} 
        options={{ title: 'السورة' }} 
      />
      <Stack.Screen 
        name="Recitation" 
        component={RecitationScreen} 
        options={{ title: 'التلاوة' }} 
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;
