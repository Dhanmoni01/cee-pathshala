import React from 'react';
import { Image } from 'react-native';

import { Images } from '../../../../constants/images';

import {
  Card,
  AvatarWrapper,
  InfoContainer,
  NameText,
  RoleBadge,
  RoleText,
  BatchText,
} from './ProfileHeaderCard.styled';

type ProfileHeaderCardProps = {
  name: string;
  role: string;
  batchName?: string | null;
};

const ProfileHeaderCard = ({
  name,
  role,
  batchName,
}: ProfileHeaderCardProps) => {
  return (
    <Card>
      <AvatarWrapper>
        <Image
          source={Images.studentProfile}
          style={{
            width: 92,
            height: 92,
            borderRadius: 46,
          }}
        />
      </AvatarWrapper>

      <InfoContainer>
        <NameText>{name}</NameText>

        <RoleBadge>
          <RoleText>🎓 {formatRole(role)}</RoleText>
        </RoleBadge>

        <BatchText>Batch: {batchName || 'Not Assigned'}</BatchText>
      </InfoContainer>
    </Card>
  );
};

const formatRole = (role: string) => {
  if (!role) {
    return 'Student';
  }

  return role.charAt(0).toUpperCase() + role.slice(1).toLowerCase();
};

export default ProfileHeaderCard;