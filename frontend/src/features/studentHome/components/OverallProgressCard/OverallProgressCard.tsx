// src/features/studentHome/components/OverallProgressCard/OverallProgressCard.tsx

import React from 'react';
import {
  Card,
  Title,
  CircleContainer,
  CircleOuter,
  CircleInner,
  PercentageText,
  PercentSymbol,
} from './OverallProgressCard.styled';

type OverallProgressCardProps = {
  percentage: number;
};

const OverallProgressCard = ({ percentage }: OverallProgressCardProps) => {
  return (
    <Card>
      <Title>Overall Progress</Title>

      <CircleContainer>
        <CircleOuter>
          <CircleInner>
            <PercentageText>
              {percentage}
              <PercentSymbol>%</PercentSymbol>
            </PercentageText>
          </CircleInner>
        </CircleOuter>
      </CircleContainer>
    </Card>
  );
};

export default OverallProgressCard;