import { Router, type IRouter } from "express";
import { eq, and, or } from "drizzle-orm";
import { db, friendshipsTable } from "@workspace/db";
import { insertFriendshipSchema } from "@workspace/db";
import { getAuth } from "@clerk/express";

const router: IRouter = Router();

// GET /api/friendships — list friendships
router.get("/friendships", async (req, res) => {
  const { userId } = req.query;
  try {
    const rows = userId
      ? await db
          .select()
          .from(friendshipsTable)
          .where(
            or(
              eq(friendshipsTable.userId, Number(userId)),
              eq(friendshipsTable.friendId, Number(userId)),
            ),
          )
      : await db.select().from(friendshipsTable);
    res.json({ friendships: rows });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch friendships" });
  }
});

// POST /api/friendships — create friendship
router.post("/friendships", async (req, res) => {
  const auth = getAuth(req);
  if (!auth || !auth.userId) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const parse = insertFriendshipSchema.safeParse(req.body);
  if (!parse.success) {
    res.status(400).json({ error: "Invalid input", details: parse.error.issues });
    return;
  }

  try {
    const inserted = await db.insert(friendshipsTable).values(parse.data).returning();
    res.status(201).json({ friendship: inserted[0] });
  } catch (err) {
    res.status(500).json({ error: "Failed to create friendship" });
  }
});

// PUT /api/friendships/:id — update status
router.put("/friendships/:id", async (req, res) => {
  const auth = getAuth(req);
  if (!auth || !auth.userId) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  try {
    const updated = await db
      .update(friendshipsTable)
      .set({ status: req.body.status })
      .where(eq(friendshipsTable.id, Number(req.params.id)))
      .returning();
    if (updated.length === 0) {
      res.status(404).json({ error: "Friendship not found" });
      return;
    }
    res.json({ friendship: updated[0] });
  } catch (err) {
    res.status(500).json({ error: "Failed to update friendship" });
  }
});

export default router;
