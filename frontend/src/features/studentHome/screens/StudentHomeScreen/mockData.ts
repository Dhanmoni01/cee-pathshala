// src/features/studentHome/screens/StudentHomeScreen/mockData.ts

import { Colors } from '../../../../constants/colors';
import { Images } from '../../../../constants/images';
import { ContinueLearning, SubjectProgress, TaskSummary } from './types';

export const continueLearningMock: ContinueLearning = {
  subject: 'Physics',
  title: 'Chapter 4: Rotational Mechanics',
  description: 'Dive deep into the principles of torque, moment of inertia, and angular...',
  progressPercentage: 35,
  imageUrl: Images.physicsBanner.uri,
};

export const taskSummaryMock: TaskSummary[] = [
  {
    id: 'pending-videos',
    title: 'Pending\nVideos',
    count: 6,
    icon: '▶',
    color: Colors.red,
    backgroundColor: Colors.redLight,
  },
  {
    id: 'pending-dpps',
    title: 'Pending\nDPPs',
    count: 4,
    icon: '📄',
    color: Colors.textSecondary,
    backgroundColor: Colors.blueLight,
  },
  {
    id: 'notes',
    title: 'Notes',
    count: 12,
    icon: '📗',
    color: Colors.green,
    backgroundColor: Colors.greenLight,
  },
];

export const subjectProgressMock: SubjectProgress[] = [
  {
    id: 'physics',
    name: 'Physics',
    percentage: 68,
    icon: '⚡',
    color: Colors.primary,
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    percentage: 42,
    icon: '⚗',
    color: Colors.secondary,
  },
  {
    id: 'math',
    name: 'Math',
    percentage: 85,
    icon: '▧',
    color: Colors.orange,
  },
];