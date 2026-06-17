import React from 'react';
import {
  Card,
  HeaderRow,
  IconText,
  TitleText,
  Row,
  LabelText,
  ValueText,
  Divider,
} from './ProgressStatsCard.styled';

type ProgressStatsCardProps = {
  icon: string;
  title: string;
  titleColor: string;
  completed: number;
  opened?: number;
  pending: number;
};

const ProgressStatsCard = ({
  icon,
  title,
  titleColor,
  completed,
  opened,
  pending,
}: ProgressStatsCardProps) => {
  return (
    <Card>
      <HeaderRow>
        <IconText color={titleColor}>{icon}</IconText>
        <TitleText color={titleColor}>{title}</TitleText>
      </HeaderRow>

      <Row>
        <LabelText>Completed</LabelText>
        <ValueText>{completed}</ValueText>
      </Row>

      {opened !== undefined && (
        <Row>
          <LabelText>Opened</LabelText>
          <ValueText>{opened}</ValueText>
        </Row>
      )}

      <Divider />

      <Row>
        <LabelText color="#D0342C">Pending</LabelText>
        <ValueText color="#D0342C">{pending}</ValueText>
      </Row>
    </Card>
  );
};

export default ProgressStatsCard;