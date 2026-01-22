export enum QuestionType {
  STAR_RATING = 'star_rating',
  EMOJI_RATING = 'emoji_rating',
  OPTION_SELECTION = 'option_selection',
  YES_NO = 'yes_no',
  TEXT_INPUT = 'text_input',
}

export interface Question {
  id: string;
  type: QuestionType;
  title: string;
  options?: string[]; // For OptionSelection
}

export const QUESTIONS: Question[] = [
  {
    id: 'durability_rating',
    type: QuestionType.STAR_RATING,
    title: 'Rate the sturdy feel of the cup',
  },
  {
    id: 'event_experience',
    type: QuestionType.EMOJI_RATING,
    title: 'How was your overall event experience?',
  },
  {
    id: 'drink_taste',
    type: QuestionType.OPTION_SELECTION,
    title: 'Did the cup affect the taste of your drink?',
    options: ['Taste was better', 'No difference', 'Taste was worse'],
  },
  {
    id: 'cup_quality',
    type: QuestionType.YES_NO,
    title: 'Would you take this cup home to reuse?',
  },
  {
    id: 'additional_comments',
    type: QuestionType.TEXT_INPUT,
    title: 'Any other feedback?',
  },
];
