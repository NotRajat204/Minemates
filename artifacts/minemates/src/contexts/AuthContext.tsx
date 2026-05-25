import { createContext, useContext, useEffect, useState, useCallback } from "react";
import type { Session, User, AuthError } from "@supabase/supabase-js";
import { supabase, generateColor, generateInitials } from "@/lib/supabase";
import type { Profile } from "@/lib/database.types";

interface AuthContextValue {
  session: Session | null;
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  signUp: (email: string, password: string, username: string) => Promise<{ error: AuthError | Error | null }>;
  signIn: (email: string, password: string) => Promise<{ error: AuthError | null }>;
  signInWithGoogle: () => Promise<{ error: AuthError | Error | null }>;
  signInWithDiscord: () => Promise<{ error: AuthError | Error | null }>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  const buildFallbackProfile = useCallback((u: import("@supabase/supabase-js").User): Profile => {
    const name =
      (u.user_metadata?.preferred_username as string) ||
      (u.user_metadata?.user_name as string) ||
      (u.user_metadata?.name as string) ||
      (u.email?.split("@")[0] ?? "player");
    return {
      id: u.id,
      username: name,
      display_name: (u.user_metadata?.full_name as string) || name,
      level: 1,
      xp: 0,
      bio: "",
      color: generateColor(u.id),
      initials: generateInitials(name),
      rank: "Bronze",
      rank_color: "#92400E",
      country: "",
      game_modes: [],
      wins: 0,
      losses: 0,
      kills: 0,
      deaths: 0,
      hours_played: 0,
      friends_count: 0,
      is_online: true,
      last_seen: new Date().toISOString(),
      current_server: null,
      avatar_url: (u.user_metadata?.avatar_url as string) ?? null,
      discord_username: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
  }, []);

  const fetchProfile = useCallback(async (u: import("@supabase/supabase-js").User) => {
    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", u.id)
        .single();
      if (data && !error) {
        setProfile(data as Profile);
      } else {
        setProfile(buildFallbackProfile(u));
      }
    } catch {
      setProfile(buildFallbackProfile(u));
    }
  }, [buildFallbackProfile]);

  const setOnlineStatus = useCallback(async (userId: string, isOnline: boolean) => {
    await supabase
      .from("profiles")
      .update({ is_online: isOnline, last_seen: new Date().toISOString() })
      .eq("id", userId);
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session: s } }) => {
      setSession(s);
      setUser(s?.user ?? null);
      if (s?.user) {
        fetchProfile(s.user);
        setOnlineStatus(s.user.id, true);
      }
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s);
      setUser(s?.user ?? null);
      if (s?.user) {
        fetchProfile(s.user);
        setOnlineStatus(s.user.id, true);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    const handleBeforeUnload = () => {
      const currentUser = supabase.auth.getUser();
      currentUser.then(({ data }) => {
        if (data.user) setOnlineStatus(data.user.id, false);
      });
    };
    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      subscription.unsubscribe();
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [fetchProfile, setOnlineStatus]);

  const signUp = async (email: string, password: string, username: string) => {
    const trimmed = username.trim().replace(/\s+/g, "_");
    const { data: existing } = await supabase
      .from("profiles")
      .select("id")
      .eq("username", trimmed)
      .maybeSingle();
    if (existing) return { error: new Error("Username already taken. Please choose another.") };

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          username: trimmed,
          preferred_username: trimmed,
          full_name: trimmed,
        },
      },
    });
    if (error) return { error };

    if (data.user) {
      const color = generateColor(data.user.id);
      const initials = generateInitials(trimmed);
      await supabase.from("profiles").upsert({
        id: data.user.id,
        username: trimmed,
        display_name: trimmed,
        color,
        initials,
        rank: "Bronze",
        rank_color: "#92400E",
        level: 1,
        xp: 0,
        wins: 0,
        losses: 0,
        kills: 0,
        deaths: 0,
        hours_played: 0,
        friends_count: 0,
        game_modes: [],
        is_online: true,
      });
    }
    return { error: null };
  };

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error };
  };

  const signInWithGoogle = async () => {
    const redirectTo = `${window.location.origin}${import.meta.env.BASE_URL ?? "/"}`;
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo },
    });
    return { error: error ?? null };
  };

  const signInWithDiscord = async () => {
    const redirectTo = `${window.location.origin}${import.meta.env.BASE_URL ?? "/"}`;
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "discord",
      options: { redirectTo },
    });
    return { error: error ?? null };
  };

  const signOut = async () => {
    if (user) await setOnlineStatus(user.id, false);
    await supabase.auth.signOut();
  };

  const refreshProfile = async () => {
    if (user) await fetchProfile(user);
  };

  return (
    <AuthContext.Provider value={{
      session, user, profile, loading,
      signUp, signIn, signInWithGoogle, signInWithDiscord,
      signOut, refreshProfile,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

