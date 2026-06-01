// src/features/studentHome/components/TaskSummaryCard/TaskSummaryCard.tsx

import React from 'react';
import {
  Card,
  IconCircle,
  IconText,
  Content,
  Title,
  CountText,
} from './TaskSummaryCard.styled';

type TaskSummaryCardProps = {
  title: string;
  count: number;
  icon: string;
  color: string;
  backgroundColor: string;
};

const TaskSummaryCard = ({
  title,
  count,
  icon,
  color,
  backgroundColor,
}: TaskSummaryCardProps) => {
  return (
    <Card>
      <IconCircle backgroundColor={backgroundColor}>
        <IconText color={color}>{icon}</IconText>
      </IconCircle>

      <Content>
        <Title>{title}</Title>
        <CountText color={color}>{count}</CountText>
      </Content>
    </Card>
  );
};

export default TaskSummaryCard;