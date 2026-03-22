export interface AppUser {
  id: string;
  email: string;
  display_name: string;
  created_at: string;
}

export interface ChildProfile {
  id: string;
  parent_user_id: string;
  name: string;
  age: number;
  avatar_name: string;
  team_name: string;
  team_practice_days: number[]; // 0=Sun, 6=Sat
  preferred_position: string;
  current_streak: number;
  longest_streak: number;
  total_sessions_completed: number;
  created_at: string;
  updated_at: string;
}

export interface Drill {
  id: string;
  name: string;
  category: DrillCategory;
  difficulty: DrillDifficulty;
  duration_seconds: number;
  reps: number | null;
  instructions: string[];
  coaching_tips: string[];
  time_target: string | null;
  equipment: string[];
  is_indoor: boolean;
  is_custom: boolean;
  measurable_type: MeasurableType | null;
}

export type DrillCategory = 'Speed' | 'Shooting' | 'Dribbling' | 'Ball Mastery' | 'Passing' | 'Footwork';
export type DrillDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';
export type MeasurableType = 'Sprint Time' | 'Shot Accuracy' | 'Dribbling Reps' | 'Passing Accuracy';

export interface TrainingPlan {
  id: string;
  child_profile_id: string;
  week_start_date: string;
  days: TrainingDay[];
  created_at: string;
}

export interface TrainingDay {
  day_of_week: number;
  type: 'teamPractice' | 'offDay' | 'restDay' | 'indoor';
  drills: PlannedDrill[];
  is_completed: boolean;
  completed_at: string | null;
}

export interface PlannedDrill {
  id: string;
  drill_id: string;
  order: number;
  custom_duration_seconds: number | null;
  custom_reps: number | null;
  is_completed: boolean;
  completed_at: string | null;
}

export interface ProgressRecord {
  id: string;
  child_profile_id: string;
  drill_id: string;
  drill_name: string;
  measurable_type: MeasurableType;
  value: number;
  is_personal_record: boolean;
  date: string;
}

export interface SessionLog {
  id: string;
  child_profile_id: string;
  training_plan_id: string;
  day_of_week: number;
  drills_completed: number;
  total_drills: number;
  duration_minutes: number;
  date: string;
  drill_results: DrillResult[];
}

export interface DrillResult {
  id: string;
  drill_id: string;
  drill_name: string;
  completed: boolean;
  measured_value: number | null;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'Streak' | 'Volume' | 'Skill' | 'Special';
  requirement_type: string;
  requirement_value: number;
}

export interface EarnedBadge {
  id: string;
  child_profile_id: string;
  badge_id: string;
  earned_at: string;
}

export interface DailyChallenge {
  title: string;
  description: string;
  category: DrillCategory;
  is_completed: boolean;
}

export interface WellnessLog {
  id?: string;
  child_profile_id: string;
  date: string;
  sleep_hours: number;
  water_glasses: number;
  energy_level: number;
  soreness_areas: SorenessArea[];
  notes: string | null;
}

export interface SorenessArea {
  body_part: string;
  severity: number; // 1-3
}

export interface WeeklyReview {
  id?: string;
  child_profile_id: string;
  week_start_date: string;
  sessions_completed: number;
  total_sessions: number;
  total_drills_completed: number;
  total_minutes_trained: number;
  biggest_improvement: string | null;
  personal_records_set: number;
  reflection_hard: string | null;
  goals_for_next_week: string[];
  created_at: string;
}

export interface WeatherData {
  temperature: number;
  condition: string;
  description: string;
  icon: string;
  is_safe_for_outdoor: boolean;
}

export type DashboardMode = 'child' | 'parent';
