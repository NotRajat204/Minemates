import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, profilesTable } from "@workspace/db";
import { insertProfileSchema } from "@workspace/db";
import { getAuth } from "@clerk/express";

const router: IRouter = Router();

// GET /api/profiles — list all profiles
router.get("/profiles", async (_req, res) => {
  try {
    const profiles = await db.select().from(profilesTable);
    res.json({ profiles });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch profiles" });
  }
});

// GET /api/profiles/:username — get single profile
router.get("/profiles/:username", async (req, res) => {
  try {
    const rows = await db
      .select()
      .from(profilesTable)
      .where(eq(profilesTable.username, req.params.username));
    if (rows.length === 0) {
      res.status(404).json({ error: "Profile not found" });
      return;
    }
    res.json({ profile: rows[0] });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch profile" });
  }
});

// POST /api/profiles — create profile (requires Clerk auth)
router.post("/profiles", async (req, res) => {
  const auth = getAuth(req);
  if (!auth || !auth.userId) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const parse = insertProfileSchema.safeParse({
    ...req.body,
    clerkId: auth.userId,
  });
  if (!parse.success) {
    res.status(400).json({ error: "Invalid input", details: parse.error.issues });
    return;
  }

  try {
    const existing = await db
      .select()
      .from(profilesTable)
      .where(eq(profilesTable.clerkId, auth.userId));
    if (existing.length > 0) {
      res.status(409).json({ error: "Profile already exists for this user" });
      return;
    }

    const inserted = await db.insert(profilesTable).values(parse.data).returning();
    res.status(201).json({ profile: inserted[0] });
  } catch (err) {
    res.status(500).json({ error: "Failed to create profile" });
  }
});

// PUT /api/profiles/:id — update profile (requires Clerk auth)
router.put("/profiles/:id", async (req, res) => {
  const auth = getAuth(req);
  if (!auth || !auth.userId) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  try {
    const rows = await db
      .select()
      .from(profilesTable)
      .where(eq(profilesTable.id, Number(req.params.id)));
    if (rows.length === 0) {
      res.status(404).json({ error: "Profile not found" });
      return;
    }
    if (rows[0].clerkId !== auth.userId) {
      res.status(403).json({ error: "Forbidden" });
      return;
    }

    const updated = await db
      .update(profilesTable)
      .set({ ...req.body, updatedAt: new Date() })
      .where(eq(profilesTable.id, Number(req.params.id)))
      .returning();
    res.json({ profile: updated[0] });
  } catch (err) {
    res.status(500).json({ error: "Failed to update profile" });
  }
});

export default router;
