import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';

import HomeScreen from '../screens/HomeScreen';
import CalendarScreen from '../screens/CalendarScreen';
import AstrologyScreen from '../screens/AstrologyScreen';
import FestivalsScreen from '../screens/FestivalsScreen';
import SettingsScreen from '../screens/SettingsScreen';
import ConverterScreen from '../screens/ConverterScreen';
import OnboardingScreen from '../screens/OnboardingScreen';

import { useSchools } from '../hooks/useSchools';
import { light, dark } from '../theme/colors';
import { useColorScheme } from 'react-native';

const Tab = createBottomTabNavigator();
const SettingsStack = createStackNavigator();
const RootStack = createStackNavigator();

const ICONS = {
  Today: '☀',
  Calendar: '🗓',
  Astrology: '✦',
  Festivals: '🎊',
  Settings: '⚙',
};

function TabIcon({ name, color }) {
  return <Text style={{ fontSize: 20, color }}>{ICONS[name]}</Text>;
}

function SettingsStackNavigator() {
  return (
    <SettingsStack.Navigator screenOptions={{ headerShown: false }}>
      <SettingsStack.Screen name="SettingsMain" component={SettingsScreen} />
      <SettingsStack.Screen name="Converter" component={ConverterScreen} />
    </SettingsStack.Navigator>
  );
}

function MainTabs() {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? dark : light;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.tabBarActive,
        tabBarInactiveTintColor: theme.tabBarInactive,
        tabBarStyle: {
          backgroundColor: theme.tabBarBackground,
          borderTopColor: theme.border,
        },
        tabBarIcon: ({ color }) => <TabIcon name={route.name} color={color} />,
      })}
    >
      <Tab.Screen name="Today" component={HomeScreen} />
      <Tab.Screen name="Calendar" component={CalendarScreen} />
      <Tab.Screen name="Astrology" component={AstrologyScreen} />
      <Tab.Screen name="Festivals" component={FestivalsScreen} />
      <Tab.Screen
        name="Settings"
        component={SettingsStackNavigator}
        listeners={({ navigation }) => ({
          tabPress: () => {
            // Always go back to the root Settings screen (not Converter sub-screen)
            navigation.navigate('Settings', { screen: 'SettingsMain' });
          },
        })}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { loading, hasOnboarded, completeOnboarding } = useSchools();

  if (loading) return null;

  return (
    <NavigationContainer>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {!hasOnboarded ? (
          <RootStack.Screen name="Onboarding">
            {(props) => <OnboardingScreen {...props} completeOnboarding={completeOnboarding} />}
          </RootStack.Screen>
        ) : (
          <RootStack.Screen name="Main" component={MainTabs} />
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
}
