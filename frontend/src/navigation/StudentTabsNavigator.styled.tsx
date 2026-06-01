import styled from 'styled-components/native';
import { Colors } from '../constants/colors';

export const TabIconContainer = styled.View<{
  focused: boolean;
}>`
  width: 54px;
  height: 30px;
  border-radius: 16px;
  align-items: center;
  justify-content: center;
  background-color: ${({ focused }) =>
    focused ? Colors.blueLight : 'transparent'};
`;

export const TabIconText = styled.Text<{
  focused: boolean;
}>`
  font-size: 18px;
  color: ${({ focused }) =>
    focused ? Colors.primary : Colors.textSecondary};
  font-weight: 800;
`;