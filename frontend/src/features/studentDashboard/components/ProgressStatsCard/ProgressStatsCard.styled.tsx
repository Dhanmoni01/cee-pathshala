import styled from 'styled-components/native';
import { Colors } from '../../../../constants/colors';

export const Card = styled.View`
  flex: 1;
  background-color: ${Colors.white};
  border-radius: 16px;
  border-width: 1px;
  border-color: ${Colors.border};
  padding: 18px;
  min-height: 176px;
  shadow-color: ${Colors.black};
  shadow-opacity: 0.08;
  shadow-radius: 8px;
  shadow-offset: 0px 3px;
  elevation: 3;
`;

export const HeaderRow = styled.View`
  flex-direction: row;
  align-items: center;
  margin-bottom: 18px;
`;

export const IconText = styled.Text<{
  color: string;
}>`
  font-size: 22px;
  color: ${({ color }) => color};
  margin-right: 8px;
`;

export const TitleText = styled.Text<{
  color: string;
}>`
  font-size: 16px;
  font-weight: 900;
  color: ${({ color }) => color};
`;

export const Row = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
`;

export const LabelText = styled.Text<{
  color?: string;
}>`
  font-size: 14px;
  color: ${({ color }) => color || Colors.textSecondary};
`;

export const ValueText = styled.Text<{
  color?: string;
}>`
  font-size: 16px;
  font-weight: 800;
  color: ${({ color }) => color || Colors.textPrimary};
`;

export const Divider = styled.View`
  height: 1px;
  background-color: ${Colors.divider};
  margin: 4px 0 12px 0;
`;