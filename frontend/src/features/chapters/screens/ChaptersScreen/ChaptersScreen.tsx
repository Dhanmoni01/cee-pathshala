// src/features/chapters/screens/ChaptersScreen/ChaptersScreen.tsx

import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList } from '../../../../navigation/AppNavigator';
import { Screens } from '../../../../navigation/navigation';

type ChaptersScreenProps = NativeStackScreenProps<
  RootStackParamList,
  typeof Screens.CHAPTERS_SCREEN
>;

const ChaptersScreen = ({ route, navigation }: ChaptersScreenProps) => {
  const { subjectId, subjectName } = route.params;

  const handleChapterPress = (chapter: { id: string; name: string }) => {
    navigation.navigate(Screens.CHAPTER_DETAILS_SCREEN, {
      subjectId,
      subjectName,
      chapterId: chapter.id,
      chapterName: chapter.name,
    });
  };

  return (
    // render subjectName as header
    // fetch chapters by subjectId
    // chapter card onPress={() => handleChapterPress(chapter)}
    null
  );
};

export default ChaptersScreen;