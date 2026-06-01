import {combineReducers} from '@reduxjs/toolkit';
import authReducer from '../features/auth/store/authSlice';
import studentDashboardReducer from '../features/studentDashboard/store/studentDashboardSlice';


export const rootReducer = combineReducers({
  auth: authReducer,
  studentDashboard: studentDashboardReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
