export type Species = "emberpaw" | "aqualing";
export type Stage = 1 | 2 | 3;
export type ActionType =
  | "feed"
  | "play"
  | "rest"
  | "train"
  | "minigame"
  | "login";
export type MissionType = "daily" | "weekly";

export interface Pet {
  id: string;
  user_id: string;
  name: string;
  species: Species;
  stage: Stage;
  level: number;
  xp: number;
  hunger: number;
  energy: number;
  happiness: number;
  health: number;
  streak_count: number;
  minigame_wins: number;
  minigame_plays_today: number;
  minigame_plays_date: string;
  last_active_date: string;
  last_fed_at: string | null;
  last_played_at: string | null;
  last_rested_at: string | null;
  last_trained_at: string | null;
  last_tick_at: string;
  created_at: string;
  updated_at: string;
}

export interface MissionCatalogItem {
  id: string;
  title: string;
  description: string;
  type: MissionType;
  action_type: ActionType;
  target_count: number;
  xp_reward: number;
  is_active: boolean;
}

export interface UserMission {
  id: string;
  user_id: string;
  mission_id: string;
  period_key: string;
  progress: number;
  completed: boolean;
  completed_at: string | null;
  created_at: string;
}

export interface AchievementCatalogItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  requirement_type: "level" | "stage" | "streak" | "minigame_wins" | "wallet";
  requirement_value: number;
}

export interface UserAchievement {
  id: string;
  user_id: string;
  achievement_id: string;
  unlocked_at: string;
}

export interface LeaderboardEntry {
  user_id: string;
  pet_name: string;
  species: Species;
  stage: Stage;
  level: number;
  xp: number;
  updated_at: string;
}

export interface OnchainEvent {
  id: string;
  user_id: string;
  wallet_address: string;
  event_type:
    | "wallet_linked"
    | "pet_registered"
    | "nft_accessory"
    | "transaction";
  signature: string | null;
  memo: string;
  created_at: string;
}
