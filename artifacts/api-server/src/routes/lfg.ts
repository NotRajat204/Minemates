import { Router, type IRouter } from "express";
import { eq, desc, and } from "drizzle-orm";
import { db, lfgPostsTable } from "@workspace/db";
import { insertLfgPostSchema } from "@workspace/db";
import { getAuth } from "@clerk/express";

const router: IRouter = Router();

// GET /api/lfg — list active LFG posts
router.get("/lfg", async (req, res) => {
  const { gameMode } = req.query;
  try {
    const rows = gameMode
      ? await db
          .select()
          .from(lfgPostsTable)
          .where(
            and(
              eq(lfgPostsTable.isActive, true),
              eq(lfgPostsTable.gameMode, String(gameMode)),
            ),
          )
          .orderBy(desc(lfgPostsTable.createdAt))
      : await db
          .select()
          .from(lfgPostsTable)
          .where(eq(lfgPostsTable.isActive, true))
          .orderBy(desc(lfgPostsTable.createdAt));
    res.json({ posts: rows });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch LFG posts" });
  }
});

// GET /api/lfg/:id — single LFG post
router.get("/lfg/:id", async (req, res) => {
  try {
    const rows = await db
      .select()
      .from(lfgPostsTable)
      .where(eq(lfgPostsTable.id, Number(req.params.id)));
    if (rows.length === 0) {
      res.status(404).json({ error: "Post not found" });
      return;
    }
    res.json({ post: rows[0] });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch post" });
  }
});

// POST /api/lfg — create LFG post
router.post("/lfg", async (req, res) => {
  const auth = getAuth(req);
  if (!auth || !auth.userId) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const parse = insertLfgPostSchema.safeParse(req.body);
  if (!parse.success) {
    res.status(400).json({ error: "Invalid input", details: parse.error.issues });
    return;
  }

  try {
    const inserted = await db.insert(lfgPostsTable).values(parse.data).returning();
    res.status(201).json({ post: inserted[0] });
  } catch (err) {
    res.status(500).json({ error: "Failed to create post" });
  }
});

// PUT /api/lfg/:id — update LFG post
router.put("/lfg/:id", async (req, res) => {
  const auth = getAuth(req);
  if (!auth || !auth.userId) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  try {
    const updated = await db
      .update(lfgPostsTable)
      .set({ ...req.body, updatedAt: new Date() })
      .where(eq(lfgPostsTable.id, Number(req.params.id)))
      .returning();
    if (updated.length === 0) {
      res.status(404).json({ error: "Post not found" });
      return;
    }
    res.json({ post: updated[0] });
  } catch (err) {
    res.status(500).json({ error: "Failed to update post" });
  }
});

// DELETE /api/lfg/:id — delete LFG post
router.delete("/lfg/:id", async (req, res) => {
  const auth = getAuth(req);
  if (!auth || !auth.userId) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  try {
    const deleted = await db
      .delete(lfgPostsTable)
      .where(eq(lfgPostsTable.id, Number(req.params.id)))
      .returning();
    if (deleted.length === 0) {
      res.status(404).json({ error: "Post not found" });
      return;
    }
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: "Failed to delete post" });
  }
});

export default router;
