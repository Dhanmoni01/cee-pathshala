import React from 'react';
import { Alert } from 'react-native';

import DashboardHeader from '../../../studentHome/components/DashboardHeader';
import ProfileHeaderCard from '../../components/ProfileHeaderCard';
import ProfileStatsCard from '../../components/ProfileStatsCard';
import AccountDetailsCard from '../../components/AccountDetailsCard';

import { Colors } from '../../../../constants/colors';
import { Screens } from '../../../../navigation/navigation';
import { useAppDispatch, useAppSelector } from '../../../../store/hooks';

import { logoutUser } from '../../../auth/store/authSlice';
import { selectLoggedInUser } from '../../../auth/store/authSelectors';
import {
  selectStudentSummary,
} from '../../store/studentDashboardSelectors';

import {
  Container,
  ScrollContainer,
  Content,
  ProfileCardSpacing,
  StatsRow,
  DetailsSection,
  LogoutButton,
  LogoutButtonText,
  BottomSpacer,
} from './StudentProfileScreen.styled';

const StudentProfileScreen = ({ navigation }: any) => {
  const dispatch = useAppDispatch();

  const loggedInUser = useAppSelector(selectLoggedInUser);
  const summary = useAppSelector(selectStudentSummary);

  const handleSettingsPress = () => {
    console.log('[StudentProfile] Settings pressed');
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await dispatch(logoutUser());

            navigation.reset({
              index: 0,
              routes: [{ name: Screens.LOGIN_SCREEN }],
            });
          },
        },
      ],
    );
  };

  return (
    <Container>
      <DashboardHeader />

      <ScrollContainer showsVerticalScrollIndicator={false}>
        <Content>
          <ProfileCardSpacing>
            <ProfileHeaderCard
              name={loggedInUser?.name || 'Student'}
              role={loggedInUser?.role || 'STUDENT'}
              batchName={loggedInUser?.batchName}
            />
          </ProfileCardSpacing>

          <StatsRow>
            <ProfileStatsCard
              icon="▶"
              count={summary?.completedVideos || 0}
              label="Completed Videos"
              backgroundColor={Colors.blueLight}
              iconColor={Colors.primary}
            />

            <ProfileStatsCard
              icon="✓"
              count={summary?.completedDpps || 0}
              label="DPPs Solved"
              backgroundColor="#FFD8B8"
              iconColor="#5B330B"
            />
          </StatsRow>

          <DetailsSection>
            <AccountDetailsCard
              phone={formatPhoneNumber(loggedInUser?.phone)}
              lastActive={formatLastActive(summary?.lastActiveAt)}
              onSettingsPress={handleSettingsPress}
            />
          </DetailsSection>

          <LogoutButton onPress={handleLogout} activeOpacity={0.85}>
            <LogoutButtonText>↪ Logout</LogoutButtonText>
          </LogoutButton>

          <BottomSpacer />
        </Content>
      </ScrollContainer>
    </Container>
  );
};

const formatPhoneNumber = (phone?: string | null) => {
  if (!phone) {
    return 'Not Available';
  }

  if (phone.startsWith('+91')) {
    return phone;
  }

  if (phone.length === 10) {
    return `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`;
  }

  return phone;
};

const formatLastActive = (lastActiveAt?: string | null) => {
  if (!lastActiveAt) {
    return 'Not Available';
  }

  const date = new Date(lastActiveAt);
  const now = new Date();

  const isToday = date.toDateString() === now.toDateString();

  const time = date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return isToday ? `Today, ${time}` : `${date.toLocaleDateString()}, ${time}`;
};

export default StudentProfileScreen;