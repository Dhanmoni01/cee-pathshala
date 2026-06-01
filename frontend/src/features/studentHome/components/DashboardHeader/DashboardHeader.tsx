// src/features/studentHome/components/DashboardHeader/DashboardHeader.tsx

import React from 'react';
import { Image } from 'react-native';
import { Images } from '../../../../constants/images';
import {
  Container,
  LeftContainer,
  AppName,
  NotificationText,
  AvatarWrapper,
} from './DashboardHeader.styled';

const DashboardHeader = () => {
  return (
    <Container>
      <LeftContainer>
        <AvatarWrapper>
          <Image
            source={Images.avatar}
            style={{ width: 34, height: 34, borderRadius: 17 }}
          />
        </AvatarWrapper>
        <AppName>CEE Pathshala</AppName>
      </LeftContainer>

      <NotificationText>♧</NotificationText>
    </Container>
  );
};

export default DashboardHeader;