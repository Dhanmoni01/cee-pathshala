// src/features/studentDashboard/screens/StudentProgressScreen/StudentProgressScreen.styled.tsx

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
  padding: 28px 20px 0px 20px;
`;

export const TitleText = styled.Text`
  font-size: 24px;
  font-weight: 900;
  color: ${Colors.textPrimary};
  margin-bottom: 18px;
`;

export const SectionSpacing = styled.View`
  margin-bottom: 22px;
`;

export const StatsRow = styled.View`
  flex-direction: row;
  gap: 14px;
  margin-bottom: 28px;
`;

export const SectionTitle = styled.Text`
  font-size: 22px;
  font-weight: 900;
  color: ${Colors.textPrimary};
  margin-bottom: 14px;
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

export const BottomSpacer = styled.View`
  height: 110px;
`;