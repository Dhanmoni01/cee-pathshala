import styled from 'styled-components/native';
import { Colors } from '../../../../constants/colors';

export const Card = styled.View`
  flex: 1;
  background-color: ${Colors.white};
  border-radius: 14px;
  padding: 22px;
  min-height: 150px;
  border-width: 1px;
  border-color: ${Colors.border};
  shadow-color: ${Colors.black};
  shadow-opacity: 0.08;
  shadow-radius: 8px;
  shadow-offset: 0px 3px;
  elevation: 3;
`;

export const IconCircle = styled.View<{
  backgroundColor: string;
}>`
  width: 58px;
  height: 58px;
  border-radius: 29px;
  background-color: ${({ backgroundColor }) => backgroundColor};
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;
`;

export const IconText = styled.Text<{
  color: string;
}>`
  font-size: 28px;
  color: ${({ color }) => color};
`;

export const CountText = styled.Text`
  font-size: 34px;
  font-weight: 900;
  color: ${Colors.textPrimary};
`;

export const LabelText = styled.Text`
  font-size: 16px;
  color: ${Colors.textSecondary};
  margin-top: 2px;
`;