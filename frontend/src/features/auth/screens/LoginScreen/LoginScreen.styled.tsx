import styled from 'styled-components/native';
import { Colors } from '../../../../constants/colors';

export const Container = styled.SafeAreaView`
  flex: 1;
  background-color: ${Colors.background};
`;

export const ContentContainer = styled.View`
  flex: 1;
  justify-content: center;
  padding-horizontal: 24px;
`;

export const Card = styled.View`
  background-color: ${Colors.cardBackground};
  border-radius: 12px;
  padding: 36px;
  border-width: 1px;
  border-color: ${Colors.divider};
  shadow-color: #000000;
  shadow-opacity: 0.08;
  shadow-radius: 12px;
  shadow-offset: 0px 4px;
  elevation: 4;
`;

export const LogoContainer = styled.View`
  width: 72px;
  height: 72px;
  border-radius: 18px;
  background-color: ${Colors.primaryLight};
  align-self: center;
  align-items: center;
  justify-content: center;
  margin-bottom: 12px;
`;

export const AppName = styled.Text`
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 2px;
  color: ${Colors.primary};
  text-align: center;
  margin-bottom: 32px;
`;

export const Title = styled.Text`
  font-size: 28px;
  font-weight: 800;
  color: ${Colors.textPrimary};
  text-align: center;
  margin-bottom: 8px;
`;

export const Subtitle = styled.Text`
  font-size: 18px;
  color: ${Colors.textSecondary};
  text-align: center;
  margin-bottom: 28px;
`;

export const InputGroup = styled.View`
  margin-bottom: 18px;
`;

export const Label = styled.Text`
  font-size: 14px;
  color: ${Colors.textPrimary};
  margin-bottom: 8px;
`;

export const InputWrapper = styled.View`
  height: 58px;
  border-width: 1px;
  border-color: ${Colors.border};
  border-radius: 8px;
  flex-direction: row;
  align-items: center;
  padding-horizontal: 16px;
`;

export const InputIcon = styled.Text`
  font-size: 22px;
  color: ${Colors.textMuted};
  margin-right: 12px;
`;

export const StyledInput = styled.TextInput`
  flex: 1;
  font-size: 18px;
  color: ${Colors.textPrimary};
`;

export const LoginButton = styled.TouchableOpacity`
  height: 60px;
  background-color: ${Colors.primary};
  border-radius: 8px;
  align-items: center;
  justify-content: center;
  flex-direction: row;
  margin-top: 10px;
`;

export const LoginButtonText = styled.Text`
  font-size: 16px;
  font-weight: 700;
  color: ${Colors.white};
`;

export const ButtonArrow = styled.Text`
  font-size: 28px;
  color: ${Colors.white};
  margin-left: 10px;
`;

export const Divider = styled.View`
  height: 1px;
  background-color: ${Colors.divider};
  margin-vertical: 26px;
`;

export const HelpTextContainer = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: center;
`;

export const HelpIcon = styled.Text`
  width: 18px;
  height: 18px;
  border-radius: 9px;
  border-width: 1px;
  border-color: ${Colors.textSecondary};
  color: ${Colors.textSecondary};
  text-align: center;
  font-size: 12px;
  margin-right: 6px;
`;

export const HelpText = styled.Text`
  font-size: 14px;
  color: ${Colors.textSecondary};
`;

export const ErrorText = styled.Text`
  font-size: 14px;
  color: #d32f2f;
  margin-bottom: 12px;
  text-align: center;
`;