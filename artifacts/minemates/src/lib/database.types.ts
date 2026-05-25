export interface Profile {
  id: string;
  username: string;
  display_name: string | null;
  level: number;
  xp: number;
  bio: string | null;
  color: string;
  initials: string;
  rank: string;
  rank_color: string;
  country: string | null;
  game_modes: string[];
  wins: number;
  losses: number;
  kills: number;
  deaths: number;
  hours_played: number;
  friends_count: number;
  is_online: boolean;
  last_seen: string;
  current_server: string | null;
  avatar_url: string | null;
  discord_username: string | null;
  created_at: string;
  updated_at: string;
}

export interface Friendship {
  id: string;
  user_id: string;
  friend_id: string;
  status: "pending" | "accepted" | "blocked";
  created_at: string;
}

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Partial<Profile> & { id: string; username: string };
        Update: Partial<Profile>;
      };
      friendships: {
        Row: Friendship;
        Insert: Omit<Friendship, "id" | "created_at">;
        Update: Partial<Friendship>;
      };
    };
  };
};
