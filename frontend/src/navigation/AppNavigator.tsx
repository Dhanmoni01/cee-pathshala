import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../features/auth/screens/LoginScreen/LoginScreen';
// import HomeScreen from '../screens/Home/HomeScreen';
import { Screens } from './navigation';
import StudentHomeScreen from '../features/studentHome/screens/StudentHomeScreen/StudentHomeScreen';
import AdminHomeScreen from '../features/adminDashboard/screens/AdminHomeScreen/AdminHomeScreen';

export type RootStackParamList = {
  [Screens.LOGIN_SCREEN]: undefined;
  [Screens.HOME_SCREEN]: undefined;
  [Screens.STUDENT_HOME_SCREEN]: undefined;
  [Screens.ADMIN_HOME_SCREEN]: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName={Screens.LOGIN_SCREEN}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name={Screens.LOGIN_SCREEN}
        component={LoginScreen}
      />

       <Stack.Screen
        name={Screens.STUDENT_HOME_SCREEN}
        component={StudentHomeScreen}
      />

       <Stack.Screen
        name={Screens.ADMIN_HOME_SCREEN}
        component={AdminHomeScreen}
      />

      {/* <Stack.Screen
        name={Screens.HOME_SCREEN}
        component={HomeScreen}
      /> */}
    </Stack.Navigator>
  );
};

export default AppNavigator;