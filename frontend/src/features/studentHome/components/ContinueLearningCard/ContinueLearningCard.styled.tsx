// src/features/studentHome/components/ContinueLearningCard/ContinueLearningCard.styled.tsx

import styled from 'styled-components/native';
import { Colors } from '../../../../constants/colors';

export const Card = styled.View`
  background-color: ${Colors.white};
  border-radius: 10px;
  margin-top: 20px;
  overflow: hidden;
  border-width: 1px;
  border-color: ${Colors.border};
  shadow-color: ${Colors.black};
  shadow-opacity: 0.08;
  shadow-radius: 8px;
  shadow-offset: 0px 3px;
  elevation: 3;
`;

export const BannerImage = styled.ImageBackground`
  height: 108px;
  justify-content: flex-end;
  padding: 12px;
`;

export const SubjectBadge = styled.View`
  background-color: ${Colors.primary};
  padding-horizontal: 10px;
  padding-vertical: 6px;
  border-radius: 4px;
  align-self: flex-start;
`;

export const SubjectBadgeText = styled.Text`
  color: ${Colors.white};
  font-size: 11px;
  font-weight: 700;
`;

export const Content = styled.View`
  padding: 14px;
`;

export const Label = styled.Text`
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
  color: ${Colors.textMuted};
  margin-bottom: 6px;
`;

export const Title = styled.Text`
  font-size: 18px;
  font-weight: 900;
  color: ${Colors.textPrimary};
  margin-bottom: 8px;
`;

export const Description = styled.Text`
  font-size: 14px;
  line-height: 21px;
  color: ${Colors.textSecondary};
  margin-bottom: 14px;
`;

export const Footer = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

export const ProgressWrapper = styled.View`
  flex: 1;
  flex-direction: row;
  align-items: center;
  margin-right: 16px;
`;

export const ProgressText = styled.Text`
  font-size: 12px;
  color: ${Colors.textSecondary};
  margin-left: 10px;
`;

export const ResumeButton = styled.TouchableOpacity`
  background-color: ${Colors.primary};
  padding-horizontal: 14px;
  padding-vertical: 10px;
  border-radius: 8px;
`;

export const ResumeButtonText = styled.Text`
  color: ${Colors.white};
  font-size: 12px;
  font-weight: 800;
`;