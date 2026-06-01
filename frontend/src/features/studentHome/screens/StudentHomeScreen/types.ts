// src/features/studentHome/screens/StudentHomeScreen/types.ts

export type TaskSummary = {
  id: string;
  title: string;
  count: number;
  icon: string;
  color: string;
  backgroundColor: string;
};

export type SubjectProgress = {
  id: string;
  name: string;
  percentage: number;
  icon: string;
  color: string;
};

export type ContinueLearning = {
  subject: string;
  title: string;
  description: string;
  progressPercentage: number;
  imageUrl: string;
};