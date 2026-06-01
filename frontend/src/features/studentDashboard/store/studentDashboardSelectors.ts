import { RootState } from '../../../store/rootReducer';

export const selectStudentDashboard = (state: RootState) =>
  state.studentDashboard.data;

export const selectStudentDashboardLoading = (state: RootState) =>
  state.studentDashboard.isLoading;

export const selectStudentDashboardError = (state: RootState) =>
  state.studentDashboard.error;

export const selectStudentInfo = (state: RootState) =>
  state.studentDashboard.data?.student || null;

export const selectStudentSummary = (state: RootState) =>
  state.studentDashboard.data?.summary || null;

export const selectSubjectProgress = (state: RootState) =>
  state.studentDashboard.data?.subjectProgress || [];

export const selectRecommendations = (state: RootState) =>
  state.studentDashboard.data?.recommendations || [];