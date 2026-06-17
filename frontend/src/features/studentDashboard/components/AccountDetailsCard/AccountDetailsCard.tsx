import React from 'react';

import {
  Card,
  HeaderText,
  Row,
  LeftContent,
  IconText,
  LabelText,
  ValueText,
  ArrowText,
} from './AccountDetailsCard.styled';

type AccountDetailsCardProps = {
  phone: string;
  lastActive: string;
  onSettingsPress?: () => void;
};

const AccountDetailsCard = ({
  phone,
  lastActive,
  onSettingsPress,
}: AccountDetailsCardProps) => {
  return (
    <Card>
      <HeaderText>ACCOUNT DETAILS</HeaderText>

      <Row>
        <LeftContent>
          <IconText>♩</IconText>
          <LabelText>Phone Number</LabelText>
        </LeftContent>
        <ValueText>{phone}</ValueText>
      </Row>

      <Row>
        <LeftContent>
          <IconText>◴</IconText>
          <LabelText>Last Active</LabelText>
        </LeftContent>
        <ValueText>{lastActive}</ValueText>
      </Row>

      <Row onPress={onSettingsPress} activeOpacity={0.8}>
        <LeftContent>
          <IconText>⚙</IconText>
          <LabelText>App Settings</LabelText>
        </LeftContent>
        <ArrowText>›</ArrowText>
      </Row>
    </Card>
  );
};

export default AccountDetailsCard;