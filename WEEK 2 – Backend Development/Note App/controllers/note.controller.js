const mongoose = require("mongoose");
const Note = require("../model/note.model");

const validateNoteFields = (body) => {
    if (typeof body.title !== "string" || !body.title.trim()) {
        return "A non-empty title is required.";
    }
    if (typeof body.content !== "string" || !body.content.trim()) {
        return "Non-empty content is required.";
    }
    return null;
};

const validateNoteId = (id, res) => {
    if (!mongoose.isObjectIdOrHexString(id)) {
        res.status(400).json({
            success: false,
            message: "The provided note ID is invalid."
        });
        return false;
    }
    return true;
};

const addNote = async (req, res) => {
    const body = req.body || {};
    const validationMessage = validateNoteFields(body);
    if (validationMessage) {
        return res.status(400).json({
            success: false,
            message: validationMessage
        });
    }

    try {
        const note = await Note.create({
            title: body.title,
            content: body.content,
            owner: req.user.id
        });
        return res.status(201).json({
            success: true,
            message: "Note created successfully.",
            data: note
        });
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: "Note validation failed.",
                details: error.message
            });
        }
        console.error("Error creating note:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to create the note at this time."
        });
    }
};

const getNotes = async (req, res) => {
    try {
        const notes = await Note.find({ owner: req.user.id }).sort({ createdAt: -1 });
        return res.status(200).json({
            success: true,
            message: "Notes retrieved successfully.",
            data: notes
        });
    } catch (error) {
        console.error("Error fetching notes:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to retrieve notes at this time."
        });
    }
};

const getNote = async (req, res) => {
    if (!validateNoteId(req.params.id, res)) return;

    try {
        const note = await Note.findOne({ _id: req.params.id, owner: req.user.id });
        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found."
            });
        }
        return res.status(200).json({
            success: true,
            message: "Note retrieved successfully.",
            data: note
        });
    } catch (error) {
        console.error("Error fetching note:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to retrieve the note at this time."
        });
    }
};

const updateNote = async (req, res) => {
    if (!validateNoteId(req.params.id, res)) return;

    const body = req.body || {};
    const validationMessage = validateNoteFields(body);
    if (validationMessage) {
        return res.status(400).json({
            success: false,
            message: validationMessage
        });
    }

    try {
        const note = await Note.findOneAndUpdate(
            { _id: req.params.id, owner: req.user.id },
            { $set: { title: body.title, content: body.content } },
            { new: true, runValidators: true }
        );
        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found."
            });
        }
        return res.status(200).json({
            success: true,
            message: "Note updated successfully.",
            data: note
        });
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: "Note validation failed.",
                details: error.message
            });
        }
        console.error("Error updating note:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to update the note at this time."
        });
    }
};

const deleteNote = async (req, res) => {
    if (!validateNoteId(req.params.id, res)) return;

    try {
        const note = await Note.findOneAndDelete({ _id: req.params.id, owner: req.user.id });
        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found."
            });
        }
        return res.status(200).json({
            success: true,
            message: "Note deleted successfully.",
            data: { id: note._id }
        });
    } catch (error) {
        console.error("Error deleting note:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to delete the note at this time."
        });
    }
};

module.exports = { addNote, getNotes, getNote, updateNote, deleteNote };
