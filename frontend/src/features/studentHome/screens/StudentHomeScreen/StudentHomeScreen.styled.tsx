// src/features/studentHome/screens/StudentHomeScreen/StudentHomeScreen.styled.tsx

import styled from 'styled-components/native';
import { Colors } from '../../../../constants/colors';

export const Container = styled.SafeAreaView`
  flex: 1;
  background-color: ${Colors.background};
`;

export const ScrollContainer = styled.ScrollView`
  flex: 1;
`;

export const Content = styled.View`
  padding: 24px 30px 0px 30px;
`;

export const GreetingTitle = styled.Text`
  font-size: 22px;
  font-weight: 900;
  color: ${Colors.primary};
`;

export const BatchText = styled.Text`
  font-size: 14px;
  color: ${Colors.textSecondary};
  margin-top: 6px;
`;

export const SectionContainer = styled.View`
  margin-top: 22px;
`;

export const TaskGrid = styled.View``;

export const TaskRow = styled.View`
  flex-direction: row;
  gap: 10px;
`;

export const FullWidthTaskCard = styled.View`
  margin-top: 12px;
`;

export const BottomSpacer = styled.View`
  height: 96px;
`;

export const LoadingContainer = styled.View`
  flex: 1;
  align-items: center;
  justify-content: center;
  padding-horizontal: 24px;
`;

export const ErrorText = styled.Text`
  font-size: 15px;
  color: ${Colors.red};
  text-align: center;
  margin-bottom: 16px;
`;

export const RetryButton = styled.TouchableOpacity`
  background-color: ${Colors.primary};
  padding-horizontal: 20px;
  padding-vertical: 12px;
  border-radius: 8px;
`;

export const RetryButtonText = styled.Text`
  color: ${Colors.white};
  font-size: 14px;
  font-weight: 800;
`;