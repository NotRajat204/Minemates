export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: "common" | "rare" | "epic" | "legendary";
  earned: string;
}

export interface GameModeStats {
  mode: string;
  wins: number;
  losses: number;
  kills: number;
  deaths: number;
  playtime: number;
}

export interface MatchHistory {
  id: string;
  mode: string;
  result: "win" | "loss";
  kills: number;
  deaths: number;
  assists: number;
  duration: number;
  server: string;
  date: string;
}

export interface Player {
  username: string;
  displayName: string;
  level: number;
  xp: number;
  xpToNext: number;
  gameModes: string[];
  online: boolean;
  currentServer?: string;
  color: string;
  initials: string;
  joinDate: string;
  country: string;
  bio: string;
  wins: number;
  losses: number;
  kills: number;
  deaths: number;
  hours: number;
  friends: number;
  rank: string;
  rankColor: string;
  badges: Badge[];
  gameModeStats: GameModeStats[];
  recentMatches: MatchHistory[];
  friends_list: string[];
}

export const PLAYERS: Player[] = [
  {
    username: "ShadowSlayer99",
    displayName: "Shadow Slayer",
    level: 87,
    xp: 87400,
    xpToNext: 90000,
    gameModes: ["PvP", "Bedwars"],
    online: true,
    currentServer: "HyperPvP Network",
    color: "#7B2FBE",
    initials: "SS",
    joinDate: "March 2021",
    country: "🇺🇸 United States",
    bio: "Full-time grinder. Bedwars is life. Looking for serious squad members who don't throw games. 4000+ games played. Let's climb together.",
    wins: 4821,
    losses: 1203,
    kills: 38420,
    deaths: 12100,
    hours: 1240,
    friends: 142,
    rank: "Diamond",
    rankColor: "#60A5FA",
    badges: [
      { id: "1", name: "Diamond Warrior", description: "Reached Diamond rank", icon: "💎", rarity: "epic", earned: "Jan 2024" },
      { id: "2", name: "Bedwars Champion", description: "Won 1000 Bedwars games", icon: "🛏️", rarity: "legendary", earned: "Aug 2023" },
      { id: "3", name: "Kill Streak", description: "20 kills in a single match", icon: "⚔️", rarity: "rare", earned: "Mar 2023" },
      { id: "4", name: "Early Adopter", description: "Joined MineMates in beta", icon: "🌱", rarity: "legendary", earned: "Mar 2021" },
      { id: "5", name: "Social Butterfly", description: "100+ friends added", icon: "🦋", rarity: "rare", earned: "Nov 2023" },
      { id: "6", name: "Speed Runner", description: "Won a match in under 3 minutes", icon: "⚡", rarity: "epic", earned: "Sep 2023" },
    ],
    gameModeStats: [
      { mode: "Bedwars", wins: 2840, losses: 620, kills: 22000, deaths: 7200, playtime: 680 },
      { mode: "PvP", wins: 1981, losses: 583, kills: 16420, deaths: 4900, playtime: 560 },
    ],
    recentMatches: [
      { id: "m1", mode: "Bedwars", result: "win", kills: 12, deaths: 2, assists: 5, duration: 18, server: "HyperPvP Network", date: "2 hours ago" },
      { id: "m2", mode: "Bedwars", result: "win", kills: 8, deaths: 1, assists: 3, duration: 24, server: "HyperPvP Network", date: "3 hours ago" },
      { id: "m3", mode: "PvP", result: "loss", kills: 4, deaths: 3, assists: 1, duration: 9, server: "HyperPvP Network", date: "5 hours ago" },
      { id: "m4", mode: "Bedwars", result: "win", kills: 15, deaths: 0, assists: 8, duration: 21, server: "HyperPvP Network", date: "Yesterday" },
      { id: "m5", mode: "PvP", result: "win", kills: 6, deaths: 2, assists: 2, duration: 7, server: "HyperPvP Network", date: "Yesterday" },
    ],
    friends_list: ["CreeperHunter", "EnderQueen", "NetherKing"],
  },
  {
    username: "CreeperHunter",
    displayName: "Creeper Hunter",
    level: 54,
    xp: 54200,
    xpToNext: 56000,
    gameModes: ["Survival", "SkyBlock"],
    online: true,
    currentServer: "SkyBlock Paradise",
    color: "#2e7d32",
    initials: "CH",
    joinDate: "July 2022",
    country: "🇬🇧 United Kingdom",
    bio: "Survival enthusiast & SkyBlock addict. Building mega farms and exploring every biome. Always happy to help new players!",
    wins: 1203,
    losses: 890,
    kills: 8410,
    deaths: 5200,
    hours: 680,
    friends: 89,
    rank: "Gold",
    rankColor: "#FBBF24",
    badges: [
      { id: "1", name: "Survivalist", description: "100 days survived in hardcore", icon: "🌿", rarity: "epic", earned: "Dec 2022" },
      { id: "2", name: "Sky High", description: "Reached Island Level 100", icon: "☁️", rarity: "rare", earned: "Feb 2023" },
      { id: "3", name: "Creeper Slayer", description: "Killed 500 Creepers", icon: "💥", rarity: "common", earned: "Sep 2022" },
    ],
    gameModeStats: [
      { mode: "Survival", wins: 743, losses: 400, kills: 5100, deaths: 3200, playtime: 380 },
      { mode: "SkyBlock", wins: 460, losses: 490, kills: 3310, deaths: 2000, playtime: 300 },
    ],
    recentMatches: [
      { id: "m1", mode: "SkyBlock", result: "win", kills: 3, deaths: 1, assists: 2, duration: 45, server: "SkyBlock Paradise", date: "1 hour ago" },
      { id: "m2", mode: "Survival", result: "win", kills: 7, deaths: 2, assists: 4, duration: 32, server: "SkyBlock Paradise", date: "4 hours ago" },
      { id: "m3", mode: "SkyBlock", result: "loss", kills: 1, deaths: 3, assists: 0, duration: 18, server: "SkyBlock Paradise", date: "Yesterday" },
    ],
    friends_list: ["ShadowSlayer99", "SteveCraft"],
  },
  {
    username: "DiamondPickaxe",
    displayName: "Diamond Pickaxe",
    level: 112,
    xp: 112800,
    xpToNext: 115000,
    gameModes: ["PvP", "SkyWars", "Bedwars"],
    online: false,
    color: "#1565c0",
    initials: "DP",
    joinDate: "January 2020",
    country: "🇩🇪 Germany",
    bio: "OG player. 5+ years in Minecraft PvP. Top 100 leaderboard regular. Competitive only — no casual. Ping must be under 80ms.",
    wins: 8943,
    losses: 2100,
    kills: 71200,
    deaths: 18000,
    hours: 3200,
    friends: 311,
    rank: "Legendary",
    rankColor: "#F59E0B",
    badges: [
      { id: "1", name: "Legend", description: "Reached Legendary rank", icon: "👑", rarity: "legendary", earned: "Jun 2023" },
      { id: "2", name: "10K Kills", description: "10,000 total kills", icon: "💀", rarity: "legendary", earned: "Apr 2022" },
      { id: "3", name: "5 Year Vet", description: "5 years on MineMates", icon: "🏆", rarity: "legendary", earned: "Jan 2025" },
      { id: "4", name: "Triple Threat", description: "Top 100 in 3 game modes", icon: "🎯", rarity: "epic", earned: "Oct 2023" },
      { id: "5", name: "Unstoppable", description: "30-win streak", icon: "🔥", rarity: "epic", earned: "Jul 2022" },
    ],
    gameModeStats: [
      { mode: "PvP", wins: 4200, losses: 900, kills: 34000, deaths: 8000, playtime: 1400 },
      { mode: "SkyWars", wins: 2943, losses: 700, kills: 23100, deaths: 6000, playtime: 1000 },
      { mode: "Bedwars", wins: 1800, losses: 500, kills: 14100, deaths: 4000, playtime: 800 },
    ],
    recentMatches: [
      { id: "m1", mode: "PvP", result: "win", kills: 18, deaths: 1, assists: 0, duration: 12, server: "HyperPvP Network", date: "2 days ago" },
      { id: "m2", mode: "SkyWars", result: "win", kills: 11, deaths: 0, assists: 2, duration: 15, server: "HyperPvP Network", date: "2 days ago" },
      { id: "m3", mode: "Bedwars", result: "win", kills: 9, deaths: 1, assists: 6, duration: 22, server: "HyperPvP Network", date: "3 days ago" },
    ],
    friends_list: ["NetherKing", "ShadowSlayer99"],
  },
  {
    username: "EnderQueen",
    displayName: "Ender Queen",
    level: 73,
    xp: 73100,
    xpToNext: 75000,
    gameModes: ["Creative", "Survival"],
    online: true,
    currentServer: "Creative Worlds",
    color: "#ad1457",
    initials: "EQ",
    joinDate: "September 2021",
    country: "🇫🇷 France",
    bio: "Creative builder & Survival explorer. I build massive castles and pixel art. DM me for build collabs — always looking for creative partners!",
    wins: 2100,
    losses: 980,
    kills: 14200,
    deaths: 8100,
    hours: 890,
    friends: 203,
    rank: "Platinum",
    rankColor: "#A78BFA",
    badges: [
      { id: "1", name: "Master Builder", description: "Built a structure rated 5 stars", icon: "🏰", rarity: "epic", earned: "Mar 2022" },
      { id: "2", name: "Pixel Artist", description: "Completed a 64x64 pixel art", icon: "🎨", rarity: "rare", earned: "Jun 2022" },
      { id: "3", name: "End Slayer", description: "Defeated the Ender Dragon 10x", icon: "🐉", rarity: "epic", earned: "Jan 2023" },
      { id: "4", name: "Social Star", description: "200+ friends", icon: "⭐", rarity: "rare", earned: "Dec 2023" },
    ],
    gameModeStats: [
      { mode: "Creative", wins: 1300, losses: 500, kills: 8200, deaths: 4900, playtime: 520 },
      { mode: "Survival", wins: 800, losses: 480, kills: 6000, deaths: 3200, playtime: 370 },
    ],
    recentMatches: [
      { id: "m1", mode: "Creative", result: "win", kills: 2, deaths: 0, assists: 8, duration: 60, server: "Creative Worlds", date: "30 min ago" },
      { id: "m2", mode: "Survival", result: "win", kills: 5, deaths: 2, assists: 3, duration: 38, server: "Creative Worlds", date: "3 hours ago" },
    ],
    friends_list: ["ShadowSlayer99", "DiamondPickaxe"],
  },
  {
    username: "NetherKing",
    displayName: "Nether King",
    level: 99,
    xp: 99500,
    xpToNext: 102000,
    gameModes: ["Bedwars", "SkyWars"],
    online: true,
    currentServer: "HyperPvP Network",
    color: "#bf360c",
    initials: "NK",
    joinDate: "May 2020",
    country: "🇧🇷 Brazil",
    bio: "Nether is my domain. Bedwars specialist, SkyWars veteran. Weekly tournament competitor. Looking for 4-man Bedwars squad.",
    wins: 6500,
    losses: 1800,
    kills: 52000,
    deaths: 14000,
    hours: 2100,
    friends: 178,
    rank: "Master",
    rankColor: "#F97316",
    badges: [
      { id: "1", name: "Nether Lord", description: "Spent 500 hours in the Nether", icon: "🔥", rarity: "epic", earned: "Nov 2021" },
      { id: "2", name: "Tournament Winner", description: "Won a weekly tournament", icon: "🏆", rarity: "legendary", earned: "Feb 2022" },
      { id: "3", name: "5K Wins", description: "5,000 wins total", icon: "🎯", rarity: "epic", earned: "Aug 2023" },
      { id: "4", name: "Squad Leader", description: "Led 100 winning squads", icon: "👥", rarity: "rare", earned: "May 2023" },
    ],
    gameModeStats: [
      { mode: "Bedwars", wins: 4100, losses: 1100, kills: 32000, deaths: 8500, playtime: 1300 },
      { mode: "SkyWars", wins: 2400, losses: 700, kills: 20000, deaths: 5500, playtime: 800 },
    ],
    recentMatches: [
      { id: "m1", mode: "Bedwars", result: "win", kills: 14, deaths: 1, assists: 7, duration: 20, server: "HyperPvP Network", date: "1 hour ago" },
      { id: "m2", mode: "SkyWars", result: "win", kills: 9, deaths: 0, assists: 1, duration: 14, server: "HyperPvP Network", date: "2 hours ago" },
      { id: "m3", mode: "Bedwars", result: "loss", kills: 6, deaths: 4, assists: 3, duration: 17, server: "HyperPvP Network", date: "4 hours ago" },
    ],
    friends_list: ["DiamondPickaxe", "ShadowSlayer99"],
  },
  {
    username: "SteveCraft",
    displayName: "Steve Craft",
    level: 31,
    xp: 31000,
    xpToNext: 33000,
    gameModes: ["Survival", "Creative"],
    online: false,
    color: "#37474f",
    initials: "SC",
    joinDate: "November 2023",
    country: "🇨🇦 Canada",
    bio: "New to competitive Minecraft. Still learning the ropes but improving every day. Looking for patient teammates to play Survival with.",
    wins: 420,
    losses: 610,
    kills: 2800,
    deaths: 3100,
    hours: 210,
    friends: 22,
    rank: "Bronze",
    rankColor: "#92400E",
    badges: [
      { id: "1", name: "First Win", description: "Won your first match", icon: "🥇", rarity: "common", earned: "Nov 2023" },
      { id: "2", name: "Getting Started", description: "Played 100 games", icon: "🎮", rarity: "common", earned: "Dec 2023" },
    ],
    gameModeStats: [
      { mode: "Survival", wins: 280, losses: 350, kills: 1800, deaths: 1900, playtime: 130 },
      { mode: "Creative", wins: 140, losses: 260, kills: 1000, deaths: 1200, playtime: 80 },
    ],
    recentMatches: [
      { id: "m1", mode: "Survival", result: "loss", kills: 1, deaths: 4, assists: 1, duration: 25, server: "SkyBlock Paradise", date: "1 day ago" },
      { id: "m2", mode: "Creative", result: "win", kills: 2, deaths: 1, assists: 0, duration: 40, server: "Creative Worlds", date: "2 days ago" },
    ],
    friends_list: ["CreeperHunter"],
  },
];

export function getPlayer(username: string): Player | undefined {
  return PLAYERS.find((p) => p.username.toLowerCase() === username.toLowerCase());
}
