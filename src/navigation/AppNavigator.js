import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import TabBar from '../components/TabBar';
import HomeScreen from '../screens/HomeScreen';
import SongScreen from '../screens/SongScreen';
import ContactScreen from '../screens/ContactScreen';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <Tab.Navigator
      tabBar={props => <TabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="HomeTab"    component={HomeScreen}    />
      <Tab.Screen name="SongsTab"   component={SongScreen}    />
      <Tab.Screen name="ContactTab" component={ContactScreen} />
    </Tab.Navigator>
  );
}
