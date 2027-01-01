import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TabBar from '../components/TabBar';
import HomeScreen from '../screens/HomeScreen';
import SongScreen from '../screens/SongScreen';
import ContactScreen from '../screens/ContactScreen';
import AboutDevelopersScreen from '../screens/AboutDevelopersScreen';

const Tab   = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function TabNavigator() {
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

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Main"             component={TabNavigator} />
      <Stack.Screen name="AboutDevelopers"  component={AboutDevelopersScreen} />
    </Stack.Navigator>
  );
}
