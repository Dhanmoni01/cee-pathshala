// src/features/studentHome/components/ContinueLearningCard/ContinueLearningCard.tsx

import React from 'react';
import AppProgressBar from '../../../../components/common/AppProgressBar';
import { Colors } from '../../../../constants/colors';
import {
  Card,
  BannerImage,
  SubjectBadge,
  SubjectBadgeText,
  Content,
  Label,
  Title,
  Description,
  Footer,
  ProgressWrapper,
  ProgressText,
  ResumeButton,
  ResumeButtonText,
} from './ContinueLearningCard.styled';

type ContinueLearningCardProps = {
  subject: string;
  title: string;
  description: string;
  progressPercentage: number;
  imageUrl: string;
  onResumePress?: () => void;
};

const ContinueLearningCard = ({
  subject,
  title,
  description,
  progressPercentage,
  imageUrl,
  onResumePress,
}: ContinueLearningCardProps) => {
  return (
    <Card>
      <BannerImage source={{ uri: imageUrl }}>
        <SubjectBadge>
          <SubjectBadgeText>{subject}</SubjectBadgeText>
        </SubjectBadge>
      </BannerImage>

      <Content>
        <Label>CONTINUE LEARNING</Label>
        <Title>{title}</Title>
        <Description>{description}</Description>

        <Footer>
          <ProgressWrapper>
            <AppProgressBar
              percentage={progressPercentage}
              color={Colors.secondary}
            />
            <ProgressText>{progressPercentage}%</ProgressText>
          </ProgressWrapper>

          <ResumeButton onPress={onResumePress} activeOpacity={0.85}>
            <ResumeButtonText>▶ Resume</ResumeButtonText>
          </ResumeButton>
        </Footer>
      </Content>
    </Card>
  );
};

export default ContinueLearningCard;