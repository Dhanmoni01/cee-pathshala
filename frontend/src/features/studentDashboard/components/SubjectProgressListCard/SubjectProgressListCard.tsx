// src/features/studentDashboard/components/SubjectProgressListCard/SubjectProgressListCard.tsx

import React from 'react';
import {
  Card,
  Row,
  SubjectName,
  PercentageText,
} from './SubjectProgressListCard.styled';

type SubjectItem = {
  subjectId: string;
  subjectName: string;
  percentage: number;
};

type SubjectProgressListCardProps = {
  subjects: SubjectItem[];
};

const SubjectProgressListCard = ({
  subjects,
}: SubjectProgressListCardProps) => {
  return (
    <Card>
      {subjects.map(subject => (
        <Row key={subject.subjectId}>
          <SubjectName>{subject.subjectName}</SubjectName>
          <PercentageText>{subject.percentage}%</PercentageText>
        </Row>
      ))}
    </Card>
  );
};

export default SubjectProgressListCard;