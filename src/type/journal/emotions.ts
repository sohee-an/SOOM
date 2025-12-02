export type EmotionScore = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export type PositiveMoment = {
  text: string;
  image: string | null; // 이미지 없을 수도 있으니까
};

export type NegativeMoment = {
  text: string;
  score: EmotionScore;
};

export type EmotionJournalEntry = {
  id: number;
  date: string; // "YYYY-MM-DD"
  positive: PositiveMoment | null;
  negative: NegativeMoment | null;
};
