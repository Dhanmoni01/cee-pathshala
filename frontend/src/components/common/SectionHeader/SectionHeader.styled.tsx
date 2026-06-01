// src/components/common/SectionHeader/SectionHeader.styled.tsx

import styled from 'styled-components/native';
import { Colors } from '../../../constants/colors';

export const Container = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
`;

export const LeftContainer = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const IconText = styled.Text`
  font-size: 18px;
  color: ${Colors.primary};
  margin-right: 8px;
`;

export const Title = styled.Text`
  font-size: 20px;
  font-weight: 800;
  color: ${Colors.textPrimary};
`;

export const ActionText = styled.Text`
  font-size: 14px;
  font-weight: 700;
  color: ${Colors.primary};
`;