import styled from 'styled-components/native';
import { Colors } from '../../../../constants/colors';

export const Card = styled.View`
  background-color: ${Colors.white};
  border-radius: 14px;
  padding: 22px;
  flex-direction: row;
  align-items: center;
  border-width: 1px;
  border-color: ${Colors.border};
  shadow-color: ${Colors.black};
  shadow-opacity: 0.08;
  shadow-radius: 8px;
  shadow-offset: 0px 3px;
  elevation: 3;
`;

export const AvatarWrapper = styled.View`
  width: 100px;
  height: 100px;
  border-radius: 50px;
  border-width: 3px;
  border-color: #b7b4ff;
  align-items: center;
  justify-content: center;
  margin-right: 22px;
`;

export const InfoContainer = styled.View`
  flex: 1;
`;

export const NameText = styled.Text`
  font-size: 30px;
  font-weight: 900;
  color: ${Colors.textPrimary};
  margin-bottom: 8px;
`;

export const RoleBadge = styled.View`
  background-color: ${Colors.purpleLight};
  padding-horizontal: 12px;
  padding-vertical: 4px;
  border-radius: 18px;
  align-self: flex-start;
  margin-bottom: 10px;
`;

export const RoleText = styled.Text`
  font-size: 16px;
  font-weight: 700;
  color: ${Colors.primary};
`;

export const BatchText = styled.Text`
  font-size: 18px;
  font-weight: 800;
  color: ${Colors.textSecondary};
`;