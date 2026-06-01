import { apiClient } from '../../../network/apiClient';
import { endpoints } from '../../../network/endpoints';
import { StudentDashboardResponse } from '../types';

export const studentDashboardService = {
  async getMyDashboard(): Promise<StudentDashboardResponse> {
    const response = await apiClient.get<StudentDashboardResponse>(
      endpoints.studentDashboard.me,
    );

    return response.data;
  },
};
