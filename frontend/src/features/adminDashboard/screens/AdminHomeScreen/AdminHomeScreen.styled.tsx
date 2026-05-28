import styled from 'styled-components/native';
import { Colors } from '../../../../constants/colors';

export const Container = styled.SafeAreaView`
  flex: 1;
  background-color: ${Colors.background};
  align-items: center;
  justify-content: center;
`;

export const Title = styled.Text`
  font-size: 24px;
  font-weight: 700;
  color: ${Colors.primary};
`;