export const Screens = {
  LOGIN_SCREEN: 'LOGIN_SCREEN',
  HOME_SCREEN: 'HOME_SCREEN',
  STUDENT_HOME_SCREEN: 'STUDENT_HOME_SCREEN',
  ADMIN_HOME_SCREEN: 'ADMIN_HOME_SCREEN',
} as const;

export type ScreenName = (typeof Screens)[keyof typeof Screens];