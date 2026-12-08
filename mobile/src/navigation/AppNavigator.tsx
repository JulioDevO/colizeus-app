import React from 'react';
import { View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Dumbbell, Home, TrendingUp, User } from 'lucide-react-native';
import { colors } from '../theme/colors';
import { HomeScreen } from '../screens/HomeScreen';
import { WorkoutsScreen } from '../screens/WorkoutsScreen';
import { EvolutionScreen, ProfileScreen } from '../screens/PlaceholderScreens';
import { ActiveWorkoutScreen } from '../screens/ActiveWorkoutScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function TabIconWrapper({ focused, children }: { focused: boolean; children: React.ReactNode }) {
  return (
    <View style={{ alignItems: 'center', width: 52 }}>
      <View
        style={{
          height: 3,
          width: 30,
          borderRadius: 2,
          backgroundColor: focused ? colors.accentGold : 'transparent',
          marginBottom: 6,
        }}
      />
      {children}
    </View>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.bgSurface,
          borderTopColor: colors.borderSubtle,
          height: 68,
          paddingBottom: 10,
        },
        tabBarActiveTintColor: colors.accentGold,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
      }}
    >
      <Tab.Screen
        name="Início"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIconWrapper focused={focused}>
              <Home color={color} size={22} />
            </TabIconWrapper>
          ),
        }}
      />
      <Tab.Screen
        name="Treinos"
        component={WorkoutsScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIconWrapper focused={focused}>
              <Dumbbell color={color} size={22} />
            </TabIconWrapper>
          ),
        }}
      />
      <Tab.Screen
        name="Evolução"
        component={EvolutionScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIconWrapper focused={focused}>
              <TrendingUp color={color} size={22} />
            </TabIconWrapper>
          ),
        }}
      />
      <Tab.Screen
        name="Você"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIconWrapper focused={focused}>
              <User color={color} size={22} />
            </TabIconWrapper>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen
        name="ActiveWorkout"
        component={ActiveWorkoutScreen}
        options={{ presentation: 'fullScreenModal' }}
      />
    </Stack.Navigator>
  );
}