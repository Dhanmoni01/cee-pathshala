// src/components/common/AppProgressBar/AppProgressBar.tsx

import React from 'react';
import { Track, Fill } from './AppProgressBar.styled';

type AppProgressBarProps = {
  percentage: number;
  color?: string;
};

const AppProgressBar = ({ percentage, color }: AppProgressBarProps) => {
  const safePercentage = Math.min(Math.max(percentage, 0), 100);

  return (
    <Track>
      <Fill percentage={safePercentage} color={color} />
    </Track>
  );
};

export default AppProgressBar;