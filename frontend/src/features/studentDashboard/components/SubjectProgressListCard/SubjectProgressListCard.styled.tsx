// src/features/studentDashboard/components/SubjectProgressListCard/SubjectProgressListCard.styled.tsx

import styled from 'styled-components/native';
import { Colors } from '../../../../constants/colors';

export const Card = styled.View`
  background-color: ${Colors.white};
  border-radius: 16px;
  border-width: 1px;
  border-color: ${Colors.border};
  padding: 20px;
  shadow-color: ${Colors.black};
  shadow-opacity: 0.08;
  shadow-radius: 8px;
  shadow-offset: 0px 3px;
  elevation: 3;
`;

export const Row = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding-vertical: 16px;
`;

export const SubjectName = styled.Text`
  font-size: 16px;
  font-weight: 800;
  color: ${Colors.textPrimary};
`;

export const PercentageText = styled.Text`
  font-size: 16px;
  font-weight: 900;
  color: ${Colors.primary};
`;