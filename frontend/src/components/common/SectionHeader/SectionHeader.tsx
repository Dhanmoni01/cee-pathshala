// src/components/common/SectionHeader/SectionHeader.tsx

import React from 'react';
import { Container, LeftContainer, IconText, Title, ActionText } from './SectionHeader.styled';

type SectionHeaderProps = {
  icon?: string;
  title: string;
  actionText?: string;
  onActionPress?: () => void;
};

const SectionHeader = ({
  icon,
  title,
  actionText,
  onActionPress,
}: SectionHeaderProps) => {
  return (
    <Container>
      <LeftContainer>
        {!!icon && <IconText>{icon}</IconText>}
        <Title>{title}</Title>
      </LeftContainer>

      {!!actionText && (
        <ActionText onPress={onActionPress}>
          {actionText}
        </ActionText>
      )}
    </Container>
  );
};

export default SectionHeader;