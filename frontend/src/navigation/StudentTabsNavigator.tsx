import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import StudentHomeScreen from '../features/studentHome/screens/StudentHomeScreen';
import SubjectsScreen from '../features/subjects/screens/SubjectsScreen';
import StudentProgressScreen from '../features/studentDashboard/screens/StudentProgressScreen';
import StudentProfileScreen from '../features/studentDashboard/screens/StudentProfileScreen';

import { Colors } from '../constants/colors';
import { Screens } from './navigation';
import {
  TabIconContainer,
  TabIconText,
} from './StudentTabsNavigator.styled';

export type StudentTabParamList = {
  [Screens.STUDENT_HOME_SCREEN]: undefined;
  [Screens.SUBJECTS_SCREEN]: undefined;
  [Screens.STUDENT_PROGRESS_SCREEN]: undefined;
  [Screens.STUDENT_PROFILE_SCREEN]: undefined;
};

const Tab = createBottomTabNavigator<StudentTabParamList>();

const getTabIcon = (
  routeName: keyof StudentTabParamList,
  focused: boolean,
) => {
  const icons = {
    [Screens.STUDENT_HOME_SCREEN]: focused ? '⌂' : '⌂',
    [Screens.SUBJECTS_SCREEN]: focused ? '▣' : '▣',
    [Screens.STUDENT_PROGRESS_SCREEN]: focused ? '▤' : '▤',
    [Screens.STUDENT_PROFILE_SCREEN]: focused ? '♙' : '♙',
  };

  return icons[routeName];
};

const getTabLabel = (routeName: keyof StudentTabParamList) => {
  const labels = {
    [Screens.STUDENT_HOME_SCREEN]: 'Home',
    [Screens.SUBJECTS_SCREEN]: 'Subjects',
    [Screens.STUDENT_PROGRESS_SCREEN]: 'Progress',
    [Screens.STUDENT_PROFILE_SCREEN]: 'Profile',
  };

  return labels[routeName];
};

const StudentTabsNavigator = () => {
  return (
    <Tab.Navigator
      initialRouteName={Screens.STUDENT_HOME_SCREEN}
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarLabel: getTabLabel(route.name),
        tabBarIcon: ({ focused }) => (
          <TabIconContainer focused={focused}>
            <TabIconText focused={focused}>
              {getTabIcon(route.name, focused)}
            </TabIconText>
          </TabIconContainer>
        ),
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textSecondary,
        tabBarStyle: {
          height: 66,
          paddingTop: 8,
          paddingBottom: 8,
          backgroundColor: Colors.white,
          borderTopWidth: 0,
          borderTopLeftRadius: 12,
          borderTopRightRadius: 12,
          position: 'absolute',
          left: 18,
          right: 18,
          bottom: 0,
          elevation: 8,
          shadowColor: Colors.black,
          shadowOpacity: 0.08,
          shadowRadius: 8,
          shadowOffset: {
            width: 0,
            height: -2,
          },
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          marginTop: 2,
        },
      })}
    >
      <Tab.Screen
        name={Screens.STUDENT_HOME_SCREEN}
        component={StudentHomeScreen}
      />

      <Tab.Screen
        name={Screens.SUBJECTS_SCREEN}
        component={SubjectsScreen}
      />

      <Tab.Screen
        name={Screens.STUDENT_PROGRESS_SCREEN}
        component={StudentProgressScreen}
      />

      <Tab.Screen
        name={Screens.STUDENT_PROFILE_SCREEN}
        component={StudentProfileScreen}
      />
    </Tab.Navigator>
  );
};

export default StudentTabsNavigator;