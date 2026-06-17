import styled from 'styled-components/native';
import { Colors } from '../../../../constants/colors';

export const Container = styled.SafeAreaView`
  flex: 1;
  background-color: ${Colors.background};
`;

export const ScrollContainer = styled.ScrollView`
  flex: 1;
`;

export const Content = styled.View`
  padding: 42px 24px 0px 24px;
`;

export const ProfileCardSpacing = styled.View`
  margin-bottom: 34px;
`;

export const StatsRow = styled.View`
  flex-direction: row;
  gap: 18px;
  margin-bottom: 92px;
`;

export const DetailsSection = styled.View`
  margin-bottom: 56px;
`;

export const LogoutButton = styled.TouchableOpacity`
  height: 76px;
  border-radius: 8px;
  background-color: ${Colors.red};
  align-items: center;
  justify-content: center;
`;

export const LogoutButtonText = styled.Text`
  font-size: 26px;
  font-weight: 900;
  color: ${Colors.white};
`;

export const BottomSpacer = styled.View`
  height: 110px;
`;