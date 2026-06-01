export type Priority = 'LOW' | 'MEDIUM' | 'HIGH';

export type ChapterStatus = 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED';

export type DashboardStudentInfo = {
  id: string;
  name: string;
  phone: string;
  batchId: string | null;
  batchName: string | null;
};

export type StudentProgressSummary = {
  overallProgressPercentage: number;
  videoProgressPercentage: number;
  dppProgressPercentage: number;
  totalVideos: number;
  completedVideos: number;
  openedVideos: number;
  pendingVideos: number;
  totalDpps: number;
  completedDpps: number;
  openedDpps: number;
  pendingDpps: number;
  totalNotes: number;
  openedNotes: number;
  lastActiveAt: string | null;
};

export type SubjectProgressItem = {
  subjectId: string;
  subjectName: string;
  videoProgressPercentage: number;
  dppProgressPercentage: number;
  completedVideos: number;
  totalVideos: number;
  completedDpps: number;
  totalDpps: number;
  status: ChapterStatus;
};

export type RecommendationItem = {
  type: string;
  title: string;
  message: string;
  priority: Priority;
};

export type StudentDashboardResponse = {
  student: DashboardStudentInfo;
  summary: StudentProgressSummary;
  subjectProgress: SubjectProgressItem[];
  recommendations: RecommendationItem[];
};

export type StudentDashboardState = {
  data: StudentDashboardResponse | null;
  isLoading: boolean;
  error: string | null;
};