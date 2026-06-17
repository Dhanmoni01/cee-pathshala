import React from 'react';
import {
  Card,
  HeaderRow,
  WarningIcon,
  TitleText,
  MessageText,
} from './RecommendationCard.styled';

type RecommendationCardProps = {
  title: string;
  message: string;
};

const RecommendationCard = ({
  title,
  message,
}: RecommendationCardProps) => {
  return (
    <Card>
      <HeaderRow>
        <WarningIcon>▲</WarningIcon>
        <TitleText>{title}</TitleText>
      </HeaderRow>

      <MessageText>{message}</MessageText>
    </Card>
  );
};

export default RecommendationCard;