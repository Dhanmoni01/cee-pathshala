import React, { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../features/auth/screens/LoginScreen';
import AdminHomeScreen from '../features/adminDashboard/screens/AdminHomeScreen';
import StudentTabsNavigator from './StudentTabsNavigator';

import { Screens } from './navigation';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { restoreAuthSession } from '../features/auth/store/authSlice';
import {
  selectAuthLoading,
  selectLoggedInUser,
} from '../features/auth/store/authSelectors';
import { Colors } from '../constants/colors';

export type RootStackParamList = {
  [Screens.LOGIN_SCREEN]: undefined;
  [Screens.STUDENT_TABS]: undefined;
  [Screens.ADMIN_HOME_SCREEN]: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  const dispatch = useAppDispatch();

  const isLoading = useAppSelector(selectAuthLoading);
  const loggedInUser = useAppSelector(selectLoggedInUser);

  useEffect(() => {
    dispatch(restoreAuthSession());
  }, [dispatch]);

  if (isLoading) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: Colors.background,
        }}
      >
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  const initialRouteName =
    loggedInUser?.role === 'ADMIN'
      ? Screens.ADMIN_HOME_SCREEN
      : loggedInUser?.role === 'STUDENT'
        ? Screens.STUDENT_TABS
        : Screens.LOGIN_SCREEN;

  return (
    <Stack.Navigator
      initialRouteName={initialRouteName}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name={Screens.LOGIN_SCREEN}
        component={LoginScreen}
      />

      <Stack.Screen
        name={Screens.STUDENT_TABS}
        component={StudentTabsNavigator}
      />

      <Stack.Screen
        name={Screens.ADMIN_HOME_SCREEN}
        component={AdminHomeScreen}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;