import React from 'react';

import {
  Card,
  IconCircle,
  IconText,
  CountText,
  LabelText,
} from './ProfileStatsCard.styled';

type ProfileStatsCardProps = {
  icon: string;
  count: number;
  label: string;
  backgroundColor: string;
  iconColor: string;
};

const ProfileStatsCard = ({
  icon,
  count,
  label,
  backgroundColor,
  iconColor,
}: ProfileStatsCardProps) => {
  return (
    <Card>
      <IconCircle backgroundColor={backgroundColor}>
        <IconText color={iconColor}>{icon}</IconText>
      </IconCircle>

      <CountText>{count}</CountText>
      <LabelText>{label}</LabelText>
    </Card>
  );
};

export default ProfileStatsCard;