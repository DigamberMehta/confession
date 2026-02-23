const express = require("express");
const bcrypt = require("bcryptjs");
const Confession = require("../models/Confession");
const router = express.Router();

// Middleware: ensure user is authenticated
const isAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) return next();
  res
    .status(401)
    .json({ error: "You must be logged in to perform this action." });
};

// GET /confessions — fetch all confessions (newest first)
router.get("/", async (req, res) => {
  try {
    const confessions = await Confession.find()
      .select("-secretCode")
      .sort({ createdAt: -1 });
    res.json(confessions);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch confessions." });
  }
});

// POST /confessions — create a new confession
router.post("/", isAuthenticated, async (req, res) => {
  const { text, secretCode } = req.body;

  if (!text || !text.trim()) {
    return res.status(400).json({ error: "Confession text is required." });
  }
  if (!secretCode || secretCode.length < 4) {
    return res
      .status(400)
      .json({ error: "Secret code must be at least 4 characters." });
  }

  try {
    const hashedCode = await bcrypt.hash(secretCode, 10);
    const confession = await Confession.create({
      text: text.trim(),
      secretCode: hashedCode,
      userId: req.user.googleId,
    });

    const { secretCode: _, ...safeConfession } = confession.toObject();
    res.status(201).json(safeConfession);
  } catch (err) {
    res.status(500).json({ error: "Failed to create confession." });
  }
});

// PUT /confessions/:id — update confession text (requires secret code)
router.put("/:id", isAuthenticated, async (req, res) => {
  const { text, secretCode } = req.body;

  if (!text || !text.trim()) {
    return res.status(400).json({ error: "Confession text is required." });
  }
  if (!secretCode) {
    return res.status(400).json({ error: "Secret code is required." });
  }

  try {
    const confession = await Confession.findById(req.params.id);
    if (!confession)
      return res.status(404).json({ error: "Confession not found." });

    const isMatch = await bcrypt.compare(secretCode, confession.secretCode);
    if (!isMatch)
      return res.status(403).json({ error: "Incorrect secret code." });

    confession.text = text.trim();
    await confession.save();

    const { secretCode: _, ...safe } = confession.toObject();
    res.json(safe);
  } catch (err) {
    res.status(500).json({ error: "Failed to update confession." });
  }
});

// DELETE /confessions/:id — delete confession (requires secret code)
router.delete("/:id", isAuthenticated, async (req, res) => {
  const { secretCode } = req.body;

  if (!secretCode) {
    return res.status(400).json({ error: "Secret code is required." });
  }

  try {
    const confession = await Confession.findById(req.params.id);
    if (!confession)
      return res.status(404).json({ error: "Confession not found." });

    const isMatch = await bcrypt.compare(secretCode, confession.secretCode);
    if (!isMatch)
      return res.status(403).json({ error: "Incorrect secret code." });

    await confession.deleteOne();
    res.json({ message: "Confession deleted successfully." });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete confession." });
  }
});

// POST /confessions/:id/react — add reaction
router.post("/:id/react", async (req, res) => {
  const { type } = req.body;
  const validTypes = ["like", "love", "laugh"];

  if (!validTypes.includes(type)) {
    return res
      .status(400)
      .json({ error: "Invalid reaction type. Use like, love, or laugh." });
  }

  try {
    const confession = await Confession.findByIdAndUpdate(
      req.params.id,
      { $inc: { [`reactions.${type}`]: 1 } },
      { new: true, select: "-secretCode" },
    );

    if (!confession)
      return res.status(404).json({ error: "Confession not found." });
    res.json(confession);
  } catch (err) {
    res.status(500).json({ error: "Failed to add reaction." });
  }
});

module.exports = router;
