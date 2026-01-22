export interface SurveyResponse {
  id?: number;
  timestamp: number;
  cup_quality: number;
  event_experience: number;
  drink_taste: string;
  durability_rating: number; // Q4 Yes/No treated as int or we should clarify requirements. 
  // Requirement says: Q4: "Would you take this cup home to reuse?" (Yes/No toggle).
  // Requirement says columns: durability_rating (int).
  // This mapping seems odd. "durability_rating" sounds like Q1 or something else.
  // Q1: "Rate the sturdy feel of the Aluminium Cup" -> cup_quality?
  // Q2: "How was your overall event experience?" -> event_experience
  // Q3: "Did the cup affect the taste of your drink?" -> drink_taste
  // Q4: "Would you take this cup home to reuse?" -> Let's check requirements again.
  
  // Re-reading requirements:
  // Columns: id, timestamp, cup_quality (int), event_experience (int), drink_taste (string), durability_rating (int), additional_comments (text).
  
  // Q1: "Rate the sturdy feel of the Aluminium Cup" (1-5 Star) -> durability_rating? Or cup_quality?
  // Q2: "How was your overall event experience?" (Emoji) -> event_experience
  // Q3: "Did the cup affect the taste of your drink?" (Options) -> drink_taste
  // Q4: "Would you take this cup home to reuse?" (Yes/No) -> Missing column? Or is this "cup_quality"?
  
  // Let's assume:
  // Q1 (Sturdy feel) -> durability_rating (int)
  // Q2 (Event experience) -> event_experience (int)
  // Q3 (Taste) -> drink_taste (string)
  // Q4 (Reuse) -> cup_quality (int) ? "Quality" might imply reuse. Or maybe I should add a column `will_reuse` (int/boolean).
  // The requirements were specific about columns.
  
  // "Columns should include: id (auto-increment), timestamp, cup_quality (int), event_experience (int), drink_taste (string), durability_rating (int), additional_comments (text)."
  
  // Let's map:
  // Q1 (Sturdy feel) -> durability_rating
  // Q2 (Event Exp) -> event_experience
  // Q3 (Taste) -> drink_taste
  // Q4 (Reuse) -> cup_quality? (Maybe reusing implies high quality?)
  // Q5 (Feedback) -> additional_comments
  
  // I will use these mappings but keep the column names as requested.
  // actually, "cup_quality" might be Q1 and "durability_rating" might be something else?
  // Let's stick to the column names provided.
  // Q1: Rate sturdy feel -> durability_rating
  // Q2: Event experience -> event_experience
  // Q3: Taste -> drink_taste
  // Q4: Take home/reuse -> cup_quality (1 for yes, 0 for no? or maybe this is a mismatch in requirements vs columns).
  // I will assume Q4 maps to `cup_quality` for now as a boolean (0/1).
  
  additional_comments: string;
}
