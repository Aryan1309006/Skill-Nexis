const express = require("express");
const router = express.Router();
const { addNote, getNotes, getNote, updateNote, deleteNote } = require("../controllers/note.controller");
const { authenticateToken } = require("../middleware/auth.middleware");

router.use(authenticateToken);

router.post("/addnote", addNote);
router.get("/getnotes", getNotes);
router.get("/getnote/:id", getNote);
router.put("/updatenote/:id", updateNote);
router.delete("/deletenote/:id", deleteNote);

module.exports = router;
