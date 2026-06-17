import styled from 'styled-components/native';
import { Colors } from '../../../../constants/colors';

export const Card = styled.View`
  background-color: ${Colors.white};
  border-radius: 14px;
  border-width: 1px;
  border-color: ${Colors.border};
  overflow: hidden;
  shadow-color: ${Colors.black};
  shadow-opacity: 0.08;
  shadow-radius: 8px;
  shadow-offset: 0px 3px;
  elevation: 3;
`;

export const HeaderText = styled.Text`
  font-size: 20px;
  font-weight: 900;
  letter-spacing: 1.5px;
  color: ${Colors.textSecondary};
  padding: 20px 22px;
`;

export const Row = styled.TouchableOpacity`
  min-height: 70px;
  padding-horizontal: 22px;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  border-top-width: 1px;
  border-top-color: ${Colors.divider};
`;

export const LeftContent = styled.View`
  flex-direction: row;
  align-items: center;
  flex: 1;
`;

export const IconText = styled.Text`
  font-size: 28px;
  color: ${Colors.textMuted};
  width: 40px;
`;

export const LabelText = styled.Text`
  font-size: 22px;
  color: ${Colors.textPrimary};
`;

export const ValueText = styled.Text`
  font-size: 18px;
  font-weight: 800;
  color: ${Colors.textSecondary};
  text-align: right;
`;

export const ArrowText = styled.Text`
  font-size: 34px;
  color: #c4c4cf;
`;