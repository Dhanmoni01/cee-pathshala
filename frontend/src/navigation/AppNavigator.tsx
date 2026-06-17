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
import ChapterDetailsScreen from '../features/chapters/screens/ChapterDetailsScreen/ChapterDetailsScreen';
import ChaptersScreen from '../features/chapters/screens/ChaptersScreen/ChaptersScreen';

export type RootStackParamList = {
  [Screens.LOGIN_SCREEN]: undefined;
  [Screens.STUDENT_TABS]: undefined;
  [Screens.ADMIN_HOME_SCREEN]: undefined;
  [Screens.CHAPTERS_SCREEN]: {
    subjectId: string;
    subjectName: string;
  };
  [Screens.CHAPTER_DETAILS_SCREEN]: {
    subjectId: string;
    subjectName: string;
    chapterId: string;
    chapterName: string;
  };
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
      <Stack.Screen
  name={Screens.CHAPTERS_SCREEN}
  component={ChaptersScreen}
/>

<Stack.Screen
  name={Screens.CHAPTER_DETAILS_SCREEN}
  component={ChapterDetailsScreen}
/>
    </Stack.Navigator>
  );
};

export default AppNavigator;