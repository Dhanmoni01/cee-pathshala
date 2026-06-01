import React, { useState } from 'react';
import { Alert, Image } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Images } from '../../../../constants/images';
import { Screens } from '../../../../navigation/navigation';
import { RootStackParamList } from '../../../../navigation/AppNavigator';

import { useAppDispatch, useAppSelector } from '../../../../store/hooks';
import { loginUser } from '../../store/authSlice';
import {
  selectAuthError,
  selectAuthLoading,
} from '../../store/authSelectors';

import {
  Container,
  ContentContainer,
  Card,
  LogoContainer,
  AppName,
  Title,
  Subtitle,
  InputGroup,
  Label,
  InputWrapper,
  InputIcon,
  StyledInput,
  LoginButton,
  LoginButtonText,
  ButtonArrow,
  Divider,
  HelpTextContainer,
  HelpIcon,
  HelpText,
  ErrorText,
} from './LoginScreen.styled';

type LoginScreenProps = NativeStackScreenProps<
  RootStackParamList,
  typeof Screens.LOGIN_SCREEN
>;

const LoginScreen = ({ navigation }: LoginScreenProps) => {
  const dispatch = useAppDispatch();

  const isLoading = useAppSelector(selectAuthLoading);
  const authError = useAppSelector(selectAuthError);

  const [phone, setPhone] = useState('9999999999');
  const [password, setPassword] = useState('admin123');

  const handleLogin = async () => {
    if (!phone.trim()) {
      Alert.alert('Validation error', 'Phone number is required');
      return;
    }

    if (!password.trim()) {
      Alert.alert('Validation error', 'Password is required');
      return;
    }

    const result = await dispatch(
      loginUser({
        phone: phone.trim(),
        password,
      }),
    );

    if (loginUser.fulfilled.match(result)) {
      const loggedInUser = result.payload.user;

      if (loggedInUser.role === 'ADMIN') {
        navigation.replace(Screens.ADMIN_HOME_SCREEN);
        return;
      }

      navigation.replace(Screens.STUDENT_TABS);
      return;
    }

    if (loginUser.rejected.match(result)) {
      Alert.alert(
        'Login failed',
        result.payload || 'Unable to login. Please try again.',
      );
    }
  };

  return (
    <Container>
      <ContentContainer>
        <Card>
          <LogoContainer>
            {/* <Image source={Images.appLogo} resizeMode="contain" /> */}
          </LogoContainer>

          <AppName>CEE PATHSHALA</AppName>

          <Title>Welcome back</Title>
          <Subtitle>Please enter your details to sign in.</Subtitle>

          <InputGroup>
            <Label>Phone Number</Label>
            <InputWrapper>
              <InputIcon>☎</InputIcon>
              <StyledInput
                placeholder="Enter phone number"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
                autoCapitalize="none"
              />
            </InputWrapper>
          </InputGroup>

          <InputGroup>
            <Label>Password</Label>
            <InputWrapper>
              <InputIcon>🔒</InputIcon>
              <StyledInput
                placeholder="Enter password"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                autoCapitalize="none"
              />
            </InputWrapper>
          </InputGroup>

          {!!authError && <ErrorText>{authError}</ErrorText>}

          <LoginButton
            onPress={handleLogin}
            activeOpacity={0.85}
            disabled={isLoading}
          >
            <LoginButtonText>
              {isLoading ? 'Logging in...' : 'Login'}
            </LoginButtonText>

            {!isLoading && <ButtonArrow>→</ButtonArrow>}
          </LoginButton>

          <Divider />

          <HelpTextContainer>
            <HelpIcon>?</HelpIcon>
            <HelpText>Contact admin if you forgot your password</HelpText>
          </HelpTextContainer>
        </Card>
      </ContentContainer>
    </Container>
  );
};

export default LoginScreen;