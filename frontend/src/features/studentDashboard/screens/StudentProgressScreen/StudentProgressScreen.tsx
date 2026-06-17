// src/features/studentDashboard/screens/StudentProgressScreen/StudentProgressScreen.tsx

import React, { useEffect } from 'react';
import { ActivityIndicator, RefreshControl } from 'react-native';

import DashboardHeader from '../../../studentHome/components/DashboardHeader';
import ProgressOverviewCard from '../../components/ProgressOverviewCard';
import RecommendationCard from '../../components/RecommendationCard';
import ProgressStatsCard from '../../components/ProgressStatsCard';
import SubjectProgressListCard from '../../components/SubjectProgressListCard';

import { Colors } from '../../../../constants/colors';
import { useAppDispatch, useAppSelector } from '../../../../store/hooks';

import { fetchStudentDashboard } from '../../store/studentDashboardSlice';
import {
  selectRecommendations,
  selectStudentDashboardError,
  selectStudentDashboardLoading,
  selectStudentSummary,
  selectSubjectProgress,
} from '../../store/studentDashboardSelectors';

import {
  Container,
  ScrollContainer,
  Content,
  TitleText,
  SectionSpacing,
  StatsRow,
  SectionTitle,
  LoadingContainer,
  ErrorText,
  RetryButton,
  RetryButtonText,
  BottomSpacer,
} from './StudentProgressScreen.styled';

const StudentProgressScreen = () => {
  const dispatch = useAppDispatch();

  const summary = useAppSelector(selectStudentSummary);
  const recommendations = useAppSelector(selectRecommendations);
  const subjectProgress = useAppSelector(selectSubjectProgress);
  const isLoading = useAppSelector(selectStudentDashboardLoading);
  const error = useAppSelector(selectStudentDashboardError);

  useEffect(() => {
    if (!summary) {
      dispatch(fetchStudentDashboard());
    }
  }, [dispatch, summary]);

  const handleRefresh = () => {
    dispatch(fetchStudentDashboard());
  };

  if (isLoading && !summary) {
    return (
      <Container>
        <DashboardHeader />
        <LoadingContainer>
          <ActivityIndicator size="large" color={Colors.primary} />
        </LoadingContainer>
      </Container>
    );
  }

  if (error && !summary) {
    return (
      <Container>
        <DashboardHeader />
        <LoadingContainer>
          <ErrorText>{error}</ErrorText>
          <RetryButton onPress={handleRefresh}>
            <RetryButtonText>Retry</RetryButtonText>
          </RetryButton>
        </LoadingContainer>
      </Container>
    );
  }

  const topRecommendation = recommendations[0];

  const mappedSubjects = subjectProgress.map(subject => ({
    subjectId: subject.subjectId,
    subjectName: subject.subjectName,
    percentage: getSubjectOverallPercentage(
      subject.videoProgressPercentage,
      subject.dppProgressPercentage,
    ),
  }));

  return (
    <Container>
      <DashboardHeader />

      <ScrollContainer
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={isLoading} onRefresh={handleRefresh} />
        }
      >
        <Content>
          <TitleText>My Progress</TitleText>

          <SectionSpacing>
            <ProgressOverviewCard
              percentage={summary?.overallProgressPercentage || 0}
            />
          </SectionSpacing>

          {!!topRecommendation && (
            <SectionSpacing>
              <RecommendationCard
                title={formatRecommendationTitle(topRecommendation.title)}
                message={topRecommendation.message}
              />
            </SectionSpacing>
          )}

          <StatsRow>
            <ProgressStatsCard
              icon="▶"
              title="Videos"
              titleColor={Colors.primary}
              completed={summary?.completedVideos || 0}
              opened={summary?.openedVideos || 0}
              pending={summary?.pendingVideos || 0}
            />

            <ProgressStatsCard
              icon="📋"
              title="DPPs"
              titleColor="#D88616"
              completed={summary?.completedDpps || 0}
              pending={summary?.pendingDpps || 0}
            />
          </StatsRow>

          <SectionSpacing>
            <SectionTitle>Subject Progress</SectionTitle>
            <SubjectProgressListCard subjects={mappedSubjects} />
          </SectionSpacing>

          <BottomSpacer />
        </Content>
      </ScrollContainer>
    </Container>
  );
};

const getSubjectOverallPercentage = (
  videoProgressPercentage: number,
  dppProgressPercentage: number,
) => {
  return Math.round((videoProgressPercentage + dppProgressPercentage) / 2);
};

const formatRecommendationTitle = (title?: string) => {
  if (!title) {
    return 'Recommendation';
  }

  return title;
};

export default StudentProgressScreen;