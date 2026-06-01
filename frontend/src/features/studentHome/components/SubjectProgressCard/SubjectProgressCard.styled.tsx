// src/features/studentHome/components/SubjectProgressCard/SubjectProgressCard.styled.tsx

import styled from 'styled-components/native';
import { Colors } from '../../../../constants/colors';

export const Card = styled.TouchableOpacity`
  background-color: ${Colors.white};
  border-radius: 10px;
  padding: 14px;
  flex-direction: row;
  align-items: center;
  margin-bottom: 12px;
  border-width: 1px;
  border-color: ${Colors.border};
  shadow-color: ${Colors.black};
  shadow-opacity: 0.07;
  shadow-radius: 6px;
  shadow-offset: 0px 2px;
  elevation: 2;
`;

export const IconBox = styled.View`
  width: 46px;
  height: 46px;
  border-radius: 8px;
  background-color: ${Colors.greyIconBg};
  align-items: center;
  justify-content: center;
  margin-right: 14px;
`;

export const IconText = styled.Text<{
  color: string;
}>`
  font-size: 24px;
  color: ${({ color }) => color};
`;

export const Content = styled.View`
  flex: 1;
`;

export const Row = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`;

export const SubjectName = styled.Text`
  font-size: 14px;
  font-weight: 800;
  color: ${Colors.textPrimary};
`;

export const Percentage = styled.Text`
  font-size: 12px;
  color: ${Colors.textSecondary};
`;

export const ProgressRow = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const ArrowText = styled.Text`
  font-size: 28px;
  color: #C7C7D2;
  margin-left: 12px;
`;