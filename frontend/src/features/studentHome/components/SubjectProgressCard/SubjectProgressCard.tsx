// src/features/studentHome/components/SubjectProgressCard/SubjectProgressCard.tsx

import React from 'react';
import AppProgressBar from '../../../../components/common/AppProgressBar';
import {
  Card,
  IconBox,
  IconText,
  Content,
  Row,
  SubjectName,
  Percentage,
  ArrowText,
  ProgressRow,
} from './SubjectProgressCard.styled';

type SubjectProgressCardProps = {
  name: string;
  icon: string;
  percentage: number;
  color: string;
  onPress?: () => void;
};

const SubjectProgressCard = ({
  name,
  icon,
  percentage,
  color,
  onPress,
}: SubjectProgressCardProps) => {
  return (
    <Card onPress={onPress} activeOpacity={0.85}>
      <IconBox>
        <IconText color={color}>{icon}</IconText>
      </IconBox>

      <Content>
        <Row>
          <SubjectName>{name}</SubjectName>
          <Percentage>{percentage}%</Percentage>
        </Row>

        <ProgressRow>
          <AppProgressBar percentage={percentage} color={color} />
        </ProgressRow>
      </Content>

      <ArrowText>›</ArrowText>
    </Card>
  );
};

export default SubjectProgressCard;