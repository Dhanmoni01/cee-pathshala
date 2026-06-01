// // src/features/studentHome/screens/StudentHomeScreen/StudentHomeScreen.tsx

// import React from 'react';
// import DashboardHeader from '../../components/DashboardHeader';
// import OverallProgressCard from '../../components/OverallProgressCard';
// import ContinueLearningCard from '../../components/ContinueLearningCard';
// import TaskSummaryCard from '../../components/TaskSummaryCard';
// import SubjectProgressCard from '../../components/SubjectProgressCard';
// import SectionHeader from '../../../../components/common/SectionHeader';

// import {
//   Container,
//   ScrollContainer,
//   Content,
//   GreetingTitle,
//   BatchText,
//   TaskGrid,
//   TaskRow,
//   FullWidthTaskCard,
//   SectionContainer,
//   BottomSpacer,
// } from './StudentHomeScreen.styled';

// import {
//   continueLearningMock,
//   subjectProgressMock,
//   taskSummaryMock,
// } from './mockData';

// const StudentHomeScreen = () => {
//   const handleResumePress = () => {
//     console.log('[StudentHome] Resume pressed');
//   };

//   const handleViewAllSubjects = () => {
//     console.log('[StudentHome] View all subjects pressed');
//   };

//   const handleSubjectPress = (subjectId: string) => {
//     console.log('[StudentHome] Subject pressed:', subjectId);
//   };

//   return (
//     <Container>
//       <DashboardHeader />

//       <ScrollContainer showsVerticalScrollIndicator={false}>
//         <Content>
//           <GreetingTitle>Hi Rahul</GreetingTitle>
//           <BatchText>CEE 2026 Summer Batch</BatchText>

//           <OverallProgressCard percentage={52} />

//           <ContinueLearningCard
//             subject={continueLearningMock.subject}
//             title={continueLearningMock.title}
//             description={continueLearningMock.description}
//             progressPercentage={continueLearningMock.progressPercentage}
//             imageUrl={continueLearningMock.imageUrl}
//             onResumePress={handleResumePress}
//           />

//           <SectionContainer>
//             <SectionHeader icon="▣" title="Your Tasks" />

//             <TaskGrid>
//               <TaskRow>
//                 <TaskSummaryCard
//                   title={taskSummaryMock[0].title}
//                   count={taskSummaryMock[0].count}
//                   icon={taskSummaryMock[0].icon}
//                   color={taskSummaryMock[0].color}
//                   backgroundColor={taskSummaryMock[0].backgroundColor}
//                 />

//                 <TaskSummaryCard
//                   title={taskSummaryMock[1].title}
//                   count={taskSummaryMock[1].count}
//                   icon={taskSummaryMock[1].icon}
//                   color={taskSummaryMock[1].color}
//                   backgroundColor={taskSummaryMock[1].backgroundColor}
//                 />
//               </TaskRow>

//               <FullWidthTaskCard>
//                 <TaskSummaryCard
//                   title={taskSummaryMock[2].title}
//                   count={taskSummaryMock[2].count}
//                   icon={taskSummaryMock[2].icon}
//                   color={taskSummaryMock[2].color}
//                   backgroundColor={taskSummaryMock[2].backgroundColor}
//                 />
//               </FullWidthTaskCard>
//             </TaskGrid>
//           </SectionContainer>

//           <SectionContainer>
//             <SectionHeader
//               icon="♙"
//               title="Subjects"
//               actionText="View All"
//               onActionPress={handleViewAllSubjects}
//             />

//             {subjectProgressMock.map(subject => (
//               <SubjectProgressCard
//                 key={subject.id}
//                 name={subject.name}
//                 icon={subject.icon}
//                 percentage={subject.percentage}
//                 color={subject.color}
//                 onPress={() => handleSubjectPress(subject.id)}
//               />
//             ))}
//           </SectionContainer>

//           <BottomSpacer />
//         </Content>
//       </ScrollContainer>
//     </Container>
//   );
// };

// export default StudentHomeScreen;







import React, { useEffect } from 'react';
import { ActivityIndicator, RefreshControl } from 'react-native';

import DashboardHeader from '../../components/DashboardHeader';
import OverallProgressCard from '../../components/OverallProgressCard';
import ContinueLearningCard from '../../components/ContinueLearningCard';
import TaskSummaryCard from '../../components/TaskSummaryCard';
import SubjectProgressCard from '../../components/SubjectProgressCard';
import SectionHeader from '../../../../components/common/SectionHeader';

import { Colors } from '../../../../constants/colors';
import { Images } from '../../../../constants/images';
import { useAppDispatch, useAppSelector } from '../../../../store/hooks';

import { fetchStudentDashboard } from '../../../studentDashboard/store/studentDashboardSlice';
import {
  selectStudentDashboardError,
  selectStudentDashboardLoading,
  selectStudentInfo,
  selectStudentSummary,
  selectSubjectProgress,
} from '../../../studentDashboard/store/studentDashboardSelectors';

import {
  Container,
  ScrollContainer,
  Content,
  GreetingTitle,
  BatchText,
  TaskGrid,
  TaskRow,
  FullWidthTaskCard,
  SectionContainer,
  BottomSpacer,
  LoadingContainer,
  ErrorText,
  RetryButton,
  RetryButtonText,
} from './StudentHomeScreen.styled';

const StudentHomeScreen = () => {
  const dispatch = useAppDispatch();

  const student = useAppSelector(selectStudentInfo);
  const summary = useAppSelector(selectStudentSummary);
  const subjectProgress = useAppSelector(selectSubjectProgress);
  const isLoading = useAppSelector(selectStudentDashboardLoading);
  const error = useAppSelector(selectStudentDashboardError);

  useEffect(() => {
    dispatch(fetchStudentDashboard());
  }, [dispatch]);

  const handleRefresh = () => {
    dispatch(fetchStudentDashboard());
  };

  const handleResumePress = () => {
    console.log('[StudentHome] Resume pressed');
  };

  const handleViewAllSubjects = () => {
    console.log('[StudentHome] View all subjects pressed');
  };

  const handleSubjectPress = (subjectId: string) => {
    console.log('[StudentHome] Subject pressed:', subjectId);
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
          <GreetingTitle>Hi {student?.name || 'Student'}</GreetingTitle>
          <BatchText>{student?.batchName || 'CEE Pathshala Batch'}</BatchText>

          <OverallProgressCard
            percentage={summary?.overallProgressPercentage || 0}
          />

          <ContinueLearningCard
            subject="Physics"
            title="Continue Learning"
            description="Resume your latest class and keep your preparation consistent."
            progressPercentage={summary?.videoProgressPercentage || 0}
            imageUrl={Images.physicsBanner.uri}
            onResumePress={handleResumePress}
          />

          <SectionContainer>
            <SectionHeader icon="▣" title="Your Tasks" />

            <TaskGrid>
              <TaskRow>
                <TaskSummaryCard
                  title={'Pending\nVideos'}
                  count={summary?.pendingVideos || 0}
                  icon="▶"
                  color={Colors.red}
                  backgroundColor={Colors.redLight}
                />

                <TaskSummaryCard
                   title={'Pending\nDPPs'}
                  count={summary?.pendingDpps || 0}
                  icon="📄"
                  color={Colors.textSecondary}
                  backgroundColor={Colors.blueLight}
                />
              </TaskRow>

              <FullWidthTaskCard>
                <TaskSummaryCard
                  title="Notes"
                  count={summary?.totalNotes || 0}
                  icon="📗"
                  color={Colors.green}
                  backgroundColor={Colors.greenLight}
                />
              </FullWidthTaskCard>
            </TaskGrid>
          </SectionContainer>

          <SectionContainer>
            <SectionHeader
              icon="♙"
              title="Subjects"
              actionText="View All"
              onActionPress={handleViewAllSubjects}
            />

            {subjectProgress.map(subject => (
              <SubjectProgressCard
                key={subject.subjectId}
                name={subject.subjectName}
                icon={getSubjectIcon(subject.subjectName)}
                percentage={getSubjectOverallPercentage(
                  subject.videoProgressPercentage,
                  subject.dppProgressPercentage,
                )}
                color={getSubjectColor(subject.subjectName)}
                onPress={() => handleSubjectPress(subject.subjectId)}
              />
            ))}
          </SectionContainer>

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

const getSubjectIcon = (subjectName: string) => {
  const name = subjectName.toLowerCase();

  if (name.includes('physics')) {
    return '⚡';
  }

  if (name.includes('chemistry')) {
    return '⚗';
  }

  if (name.includes('math')) {
    return '▧';
  }

  return '📘';
};

const getSubjectColor = (subjectName: string) => {
  const name = subjectName.toLowerCase();

  if (name.includes('physics')) {
    return Colors.primary;
  }

  if (name.includes('chemistry')) {
    return Colors.secondary;
  }

  if (name.includes('math')) {
    return Colors.orange;
  }

  return Colors.primary;
};

export default StudentHomeScreen;