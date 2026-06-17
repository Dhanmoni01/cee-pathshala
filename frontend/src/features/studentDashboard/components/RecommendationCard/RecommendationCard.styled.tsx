import styled from 'styled-components/native';

export const Card = styled.View`
  background-color: #fff3f1;
  border-width: 1px;
  border-color: #ffd8d2;
  border-radius: 16px;
  padding: 18px 20px;
`;

export const HeaderRow = styled.View`
  flex-direction: row;
  align-items: center;
  margin-bottom: 10px;
`;

export const WarningIcon = styled.Text`
  font-size: 18px;
  color: #ba2d1f;
  margin-right: 10px;
`;

export const TitleText = styled.Text`
  font-size: 16px;
  font-weight: 900;
  color: #2d2d2d;
`;

export const MessageText = styled.Text`
  font-size: 16px;
  line-height: 28px;
  color: #4e4e5c;
`;