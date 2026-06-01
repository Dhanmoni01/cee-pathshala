// src/features/studentHome/components/DashboardHeader/DashboardHeader.styled.tsx

import styled from 'styled-components/native';
import { Colors } from '../../../../constants/colors';

export const Container = styled.View`
  height: 64px;
  background-color: ${Colors.white};
  padding-horizontal: 14px;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  border-bottom-width: 1px;
  border-bottom-color: ${Colors.divider};
`;

export const LeftContainer = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const AvatarWrapper = styled.View`
  width: 38px;
  height: 38px;
  border-radius: 19px;
  align-items: center;
  justify-content: center;
  margin-right: 12px;
`;

export const AppName = styled.Text`
  font-size: 18px;
  font-weight: 800;
  color: ${Colors.primary};
`;

export const NotificationText = styled.Text`
  font-size: 22px;
  color: ${Colors.textPrimary};
`;