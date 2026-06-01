// src/features/studentHome/components/OverallProgressCard/OverallProgressCard.styled.tsx

import styled from 'styled-components/native';
import { Colors } from '../../../../constants/colors';

export const Card = styled.View`
  background-color: ${Colors.white};
  border-radius: 10px;
  padding: 16px;
  margin-top: 20px;
  border-width: 1px;
  border-color: ${Colors.border};
  shadow-color: ${Colors.black};
  shadow-opacity: 0.08;
  shadow-radius: 8px;
  shadow-offset: 0px 3px;
  elevation: 3;
`;

export const Title = styled.Text`
  font-size: 14px;
  font-weight: 800;
  color: ${Colors.textPrimary};
`;

export const CircleContainer = styled.View`
  align-items: center;
  justify-content: center;
  padding-vertical: 18px;
`;

export const CircleOuter = styled.View`
  width: 96px;
  height: 96px;
  border-radius: 48px;
  border-width: 8px;
  border-color: ${Colors.orange};
  align-items: center;
  justify-content: center;
`;

export const CircleInner = styled.View`
  width: 74px;
  height: 74px;
  border-radius: 37px;
  background-color: ${Colors.white};
  align-items: center;
  justify-content: center;
`;

export const PercentageText = styled.Text`
  font-size: 42px;
  font-weight: 900;
  color: ${Colors.primary};
`;

export const PercentSymbol = styled.Text`
  font-size: 20px;
  color: ${Colors.primary};
`;