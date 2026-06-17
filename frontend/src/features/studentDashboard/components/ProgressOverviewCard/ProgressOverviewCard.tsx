import React from 'react';
import {
  Card,
  LeftSection,
  TitleText,
  PercentageRow,
  PercentageText,
  PercentSymbol,
  SubtitleText,
  RightSection,
  RingOuter,
  RingInner,
  AwardIcon,
} from './ProgressOverviewCard.styled';

type ProgressOverviewCardProps = {
  percentage: number;
};

const ProgressOverviewCard = ({
  percentage,
}: ProgressOverviewCardProps) => {
  return (
    <Card>
      <LeftSection>
        <TitleText>Overall Preparation</TitleText>

        <PercentageRow>
          <PercentageText>{percentage}</PercentageText>
          <PercentSymbol>%</PercentSymbol>
        </PercentageRow>

        <SubtitleText>Keep up the good work!</SubtitleText>
      </LeftSection>

      <RightSection>
        <RingOuter>
          <RingInner>
            <AwardIcon>✪</AwardIcon>
          </RingInner>
        </RingOuter>
      </RightSection>
    </Card>
  );
};

export default ProgressOverviewCard;