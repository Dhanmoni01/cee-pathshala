// src/features/chapters/screens/ChapterDetailsScreen/ChapterDetailsScreen.tsx

import React, { useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList } from '../../../../navigation/AppNavigator';
import { Screens } from '../../../../navigation/navigation';

type ChapterDetailsScreenProps = NativeStackScreenProps<
  RootStackParamList,
  typeof Screens.CHAPTER_DETAILS_SCREEN
>;

const ChapterDetailsScreen = ({
  route,
  navigation,
}: ChapterDetailsScreenProps) => {
  const { subjectName, chapterName, chapterId } = route.params;

  const [activeTab, setActiveTab] = useState<'VIDEOS' | 'DPPS' | 'NOTES'>(
    'VIDEOS',
  );

  return (
    <>
      {/* Header */}
      {/* Back button -> navigation.goBack() */}

      {/* Use dynamic values */}
      {/* Subject: subjectName.toUpperCase() */}
      {/* Chapter: chapterName */}

      {/* Tabs */}
      {/* Videos -> GET /api/chapters/{chapterId}/videos */}
      {/* DPPs -> GET /api/chapters/{chapterId}/dpps */}
      {/* Notes -> GET /api/chapters/{chapterId}/notes */}
    </>
  );
};

export default ChapterDetailsScreen;