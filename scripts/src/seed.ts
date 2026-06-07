import { db, profilesTable, friendshipsTable, lfgPostsTable } from "@workspace/db";

const MOCK_PLAYERS = [
  {
    username: "ShadowSlayer99",
    displayName: "Shadow Slayer",
    level: 87,
    xp: 87400,
    color: "#7B2FBE",
    initials: "SS",
    rank: "Diamond",
    rankColor: "#60A5FA",
    country: "🇺🇸 United States",
    bio: "Full-time grinder. Bedwars is life. Looking for serious squad members who don't throw games. 4000+ games played.",
    wins: 4821,
    losses: 1203,
    kills: 38420,
    deaths: 12100,
    hoursPlayed: 1240,
    friendsCount: 142,
    gameModes: ["PvP", "Bedwars"],
    isOnline: true,
    currentServer: "HyperPvP Network",
    clerkId: "seed_shadow",
    avatarUrl: null,
    discordUsername: null,
  },
  {
    username: "CreeperHunter",
    displayName: "Creeper Hunter",
    level: 54,
    xp: 54200,
    color: "#2e7d32",
    initials: "CH",
    rank: "Gold",
    rankColor: "#FBBF24",
    country: "🇬🇧 United Kingdom",
    bio: "Survival enthusiast & SkyBlock addict. Building mega farms and exploring every biome. Always happy to help new players!",
    wins: 1203,
    losses: 890,
    kills: 8410,
    deaths: 5200,
    hoursPlayed: 680,
    friendsCount: 89,
    gameModes: ["Survival", "SkyBlock"],
    isOnline: true,
    currentServer: "SkyBlock Paradise",
    clerkId: "seed_creeper",
    avatarUrl: null,
    discordUsername: null,
  },
  {
    username: "DiamondPickaxe",
    displayName: "Diamond Pickaxe",
    level: 112,
    xp: 112800,
    color: "#1565c0",
    initials: "DP",
    rank: "Legendary",
    rankColor: "#F59E0B",
    country: "🇩🇪 Germany",
    bio: "OG player. 5+ years in Minecraft PvP. Top 100 leaderboard regular. Competitive only — no casual.",
    wins: 8943,
    losses: 2100,
    kills: 71200,
    deaths: 18000,
    hoursPlayed: 3200,
    friendsCount: 311,
    gameModes: ["PvP", "SkyWars", "Bedwars"],
    isOnline: false,
    currentServer: null,
    clerkId: "seed_diamond",
    avatarUrl: null,
    discordUsername: null,
  },
  {
    username: "EnderQueen",
    displayName: "Ender Queen",
    level: 73,
    xp: 73100,
    color: "#ad1457",
    initials: "EQ",
    rank: "Platinum",
    rankColor: "#A78BFA",
    country: "🇫🇷 France",
    bio: "Creative builder & Survival explorer. I build massive castles and pixel art. DM me for build collabs!",
    wins: 2100,
    losses: 980,
    kills: 14200,
    deaths: 8100,
    hoursPlayed: 890,
    friendsCount: 203,
    gameModes: ["Creative", "Survival"],
    isOnline: true,
    currentServer: "Creative Worlds",
    clerkId: "seed_ender",
    avatarUrl: null,
    discordUsername: null,
  },
  {
    username: "NetherKing",
    displayName: "Nether King",
    level: 99,
    xp: 99500,
    color: "#bf360c",
    initials: "NK",
    rank: "Master",
    rankColor: "#F97316",
    country: "🇧🇷 Brazil",
    bio: "Nether is my domain. Bedwars specialist, SkyWars veteran. Weekly tournament competitor.",
    wins: 6500,
    losses: 1800,
    kills: 52000,
    deaths: 14000,
    hoursPlayed: 2100,
    friendsCount: 178,
    gameModes: ["Bedwars", "SkyWars"],
    isOnline: true,
    currentServer: "HyperPvP Network",
    clerkId: "seed_nether",
    avatarUrl: null,
    discordUsername: null,
  },
  {
    username: "SteveCraft",
    displayName: "Steve Craft",
    level: 31,
    xp: 31000,
    color: "#37474f",
    initials: "SC",
    rank: "Bronze",
    rankColor: "#92400E",
    country: "🇨🇦 Canada",
    bio: "New to competitive Minecraft. Still learning the ropes but improving every day.",
    wins: 420,
    losses: 610,
    kills: 2800,
    deaths: 3100,
    hoursPlayed: 210,
    friendsCount: 22,
    gameModes: ["Survival", "Creative"],
    isOnline: false,
    currentServer: null,
    clerkId: "seed_steve",
    avatarUrl: null,
    discordUsername: null,
  },
];

async function seed() {
  console.log("Seeding database...");

  // Clear existing data
  await db.delete(friendshipsTable);
  await db.delete(lfgPostsTable);
  await db.delete(profilesTable);

  console.log("Cleared existing data.");

  // Insert profiles
  const inserted = await db.insert(profilesTable).values(MOCK_PLAYERS).returning();
  console.log(`Inserted ${inserted.length} profiles.`);

  // Create friendships
  const friendPairs = [
    { userId: 1, friendId: 2 },
    { userId: 1, friendId: 3 },
    { userId: 1, friendId: 4 },
    { userId: 2, friendId: 5 },
    { userId: 3, friendId: 4 },
    { userId: 3, friendId: 5 },
    { userId: 4, friendId: 1 },
  ];
  await db.insert(friendshipsTable).values(friendPairs);
  console.log(`Inserted ${friendPairs.length} friendships.`);

  // Create LFG posts
  const lfgPosts = [
    { authorId: 1, title: "Looking for 4v4 Bedwars squad", description: "Need 3 players, diamond+ rank", gameMode: "Bedwars", serverAddress: "play.hyperpvp.com", maxPlayers: 4, currentPlayers: 1 },
    { authorId: 2, title: "SkyBlock co-op", description: "Casual co-op, building a mega farm", gameMode: "SkyBlock", serverAddress: "skyblock.paradise", maxPlayers: 3, currentPlayers: 1 },
    { authorId: 5, title: "SkyWars tournament team", description: "Serious competitors only", gameMode: "SkyWars", serverAddress: "play.hyperpvp.com", maxPlayers: 4, currentPlayers: 2 },
  ];
  await db.insert(lfgPostsTable).values(lfgPosts);
  console.log(`Inserted ${lfgPosts.length} LFG posts.`);

  console.log("Seed complete!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
