import styled from 'styled-components/native';
import { Colors } from '../../../../constants/colors';

export const Container = styled.SafeAreaView`
  flex: 1;
  background-color: ${Colors.background};
  align-items: center;
  justify-content: center;
  padding-horizontal: 24px;
`;

export const Title = styled.Text`
  font-size: 24px;
  font-weight: 900;
  color: ${Colors.primary};
`;

export const Subtitle = styled.Text`
  font-size: 14px;
  color: ${Colors.textSecondary};
  text-align: center;
  margin-top: 8px;
`;