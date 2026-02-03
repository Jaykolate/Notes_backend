const express = require("express");
const Note = require("../models/Note");
const createNoteLimiter = require("../middleware/RateLimiter");

const router = express.Router();

//create a note
router.post("/", createNoteLimiter, async (req, res) => {
  try {
    let { title, content } = req.body;

    title = title?.trim();
    content = content?.trim();

    if (!title || !content) {
      return res.status(400).json({
        message: "Title and content are required"
      });
    }

    const note = await Note.create({ title, content });
    res.status(201).json(note);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

//get all notes

router.get("/", async (req, res) => {
  try {
    const notes = await Note.find().sort({ updatedAt: -1 });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

//update a note

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const note = await Note.findById(id);

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    const updates = {};

    if (req.body.title?.trim() && req.body.title.trim() !== note.title) {
      updates.title = req.body.title.trim();
    }

    if (
      req.body.content?.trim() &&
      req.body.content.trim() !== note.content
    ) {
      updates.content = req.body.content.trim();
    }

    if (Object.keys(updates).length === 0) {
      return res.status(200).json({
        message: "No changes detected"
      });
    }

    const updatedNote = await Note.findByIdAndUpdate(id, updates, {
      new: true
    });

    res.json(updatedNote);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

//seach notes

router.get("/search", async (req, res) => {
  try {
    let q = req.query.q;

    if (!q || !q.trim()) {
      return res.status(400).json({
        message: "Search query cannot be empty"
      });
    }

    q = q.trim();
    const regex = new RegExp(q, "i");

    const notes = await Note.find({
      $or: [{ title: regex }, { content: regex }]
    });

    res.json(notes);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
