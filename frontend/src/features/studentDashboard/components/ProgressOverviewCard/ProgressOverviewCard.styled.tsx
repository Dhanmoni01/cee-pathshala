import styled from 'styled-components/native';
import { Colors } from '../../../../constants/colors';

export const Card = styled.View`
  background-color: ${Colors.white};
  border-radius: 16px;
  border-width: 1px;
  border-color: ${Colors.border};
  padding: 22px;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  shadow-color: ${Colors.black};
  shadow-opacity: 0.08;
  shadow-radius: 8px;
  shadow-offset: 0px 3px;
  elevation: 3;
`;

export const LeftSection = styled.View`
  flex: 1;
  padding-right: 16px;
`;

export const TitleText = styled.Text`
  font-size: 18px;
  color: ${Colors.textSecondary};
  margin-bottom: 14px;
`;

export const PercentageRow = styled.View`
  flex-direction: row;
  align-items: flex-end;
  margin-bottom: 10px;
`;

export const PercentageText = styled.Text`
  font-size: 42px;
  font-weight: 900;
  color: ${Colors.primary};
  line-height: 46px;
`;

export const PercentSymbol = styled.Text`
  font-size: 16px;
  color: ${Colors.textSecondary};
  margin-left: 8px;
  margin-bottom: 4px;
`;

export const SubtitleText = styled.Text`
  font-size: 14px;
  color: ${Colors.textSecondary};
`;

export const RightSection = styled.View`
  align-items: center;
  justify-content: center;
`;

export const RingOuter = styled.View`
  width: 98px;
  height: 98px;
  border-radius: 49px;
  border-width: 8px;
  border-color: ${Colors.primary};
  align-items: center;
  justify-content: center;
`;

export const RingInner = styled.View`
  width: 62px;
  height: 62px;
  border-radius: 31px;
  align-items: center;
  justify-content: center;
`;

export const AwardIcon = styled.Text`
  font-size: 28px;
  color: ${Colors.primary};
`;