// src/components/common/AppProgressBar/AppProgressBar.styled.tsx

import styled from 'styled-components/native';
import { Colors } from '../../../constants/colors';

export const Track = styled.View`
  flex: 1;
  height: 7px;
  border-radius: 10px;
  background-color: ${Colors.progressTrack};
  overflow: hidden;
`;

export const Fill = styled.View<{
  percentage: number;
  color?: string;
}>`
  width: ${({ percentage }) => percentage}%;
  height: 100%;
  border-radius: 10px;
  background-color: ${({ color }) => color || Colors.primary};
`;