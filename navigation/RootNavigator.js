import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import AuthScreen from '../screens/AuthScreen';
import BottomTabs from './BottomTabs';
import PickupScheduleScreen from '../screens/PickupScheduleScreen';
import MapViewScreen from '../screens/MapViewScreen';
import CSRAnalyticsScreen from '../screens/CSRAnalyticsScreen';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Auth"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="Auth" component={AuthScreen} />
      <Stack.Screen name="Main" component={BottomTabs} />
      <Stack.Screen name="PickupSchedule" component={PickupScheduleScreen} />
      <Stack.Screen name="MapView" component={MapViewScreen} />
      <Stack.Screen name="CSRAnalytics" component={CSRAnalyticsScreen} />
    </Stack.Navigator>
  );
}
