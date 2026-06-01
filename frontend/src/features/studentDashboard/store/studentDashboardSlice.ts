import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import {
  StudentDashboardResponse,
  StudentDashboardState,
} from '../types';
import { studentDashboardService } from '../services/studentDashboardService';

const initialState: StudentDashboardState = {
  data: null,
  isLoading: false,
  error: null,
};

export const fetchStudentDashboard = createAsyncThunk<
  StudentDashboardResponse,
  void,
  { rejectValue: string }
>('studentDashboard/fetchStudentDashboard', async (_, { rejectWithValue }) => {
  try {
    return await studentDashboardService.getMyDashboard();
  } catch (error: any) {
    const errorMessage =
      error?.response?.data?.message ||
      'Unable to fetch dashboard. Please try again.';

    return rejectWithValue(errorMessage);
  }
});

const studentDashboardSlice = createSlice({
  name: 'studentDashboard',
  initialState,
  reducers: {
    clearStudentDashboardError: state => {
      state.error = null;
    },
    resetStudentDashboard: state => {
      state.data = null;
      state.isLoading = false;
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchStudentDashboard.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchStudentDashboard.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
        state.error = null;
      })
      .addCase(fetchStudentDashboard.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || 'Unable to fetch dashboard';
      });
  },
});

export const {
  clearStudentDashboardError,
  resetStudentDashboard,
} = studentDashboardSlice.actions;

export default studentDashboardSlice.reducer;