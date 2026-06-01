// src/features/studentHome/components/TaskSummaryCard/TaskSummaryCard.styled.tsx

import styled from 'styled-components/native';
import { Colors } from '../../../../constants/colors';

export const Card = styled.View`
  flex: 1;
  min-height: 84px;
  background-color: ${Colors.white};
  border-radius: 10px;
  padding: 14px;
  flex-direction: row;
  align-items: center;
  border-width: 1px;
  border-color: ${Colors.border};
  shadow-color: ${Colors.black};
  shadow-opacity: 0.07;
  shadow-radius: 6px;
  shadow-offset: 0px 2px;
  elevation: 2;
`;

export const IconCircle = styled.View<{
  backgroundColor: string;
}>`
  width: 38px;
  height: 38px;
  border-radius: 19px;
  background-color: ${({ backgroundColor }) => backgroundColor};
  align-items: center;
  justify-content: center;
  margin-right: 12px;
`;

export const IconText = styled.Text<{
  color: string;
}>`
  font-size: 18px;
  color: ${({ color }) => color};
`;

export const Content = styled.View`
  flex: 1;
`;

export const Title = styled.Text`
  font-size: 13px;
  font-weight: 800;
  color: ${Colors.textPrimary};
`;

export const CountText = styled.Text<{
  color: string;
}>`
  font-size: 18px;
  font-weight: 900;
  color: ${({ color }) => color};
  margin-top: 2px;
`;