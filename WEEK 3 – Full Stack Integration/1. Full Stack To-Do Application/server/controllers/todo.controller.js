const mongoose = require("mongoose");
const Todo = require("../model/todo.model");


const addTodo = async (req, res) => {
    try {
        const { title, description } = req.body || {};
        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Todo title is required."
            });
        }
        if (description !== undefined && description !== null && typeof description !== "string") {
            return res.status(400).json({
                success: false,
                message: "Todo description must be a string."
            });
        }

        const newTodo = await Todo.create({
            title: title.trim(),
            description: typeof description === "string" ? description.trim() : "",
            owner: req.user.id
        });
        res.status(201).json({
            success: true,
            message: "Todo added successfully.",
            data: newTodo
        });
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: "Todo validation failed.",
                details: error.message
            });
        }
        console.error("Error creating todo:", error);
        res.status(500).json({
            success: false,
            message: "Unable to create the todo at this time."
        });
    }
};

const getTodos = async (req, res) => {
    try {
        const todos = await Todo.find({ owner: req.user.id });
        res.status(200).json({
            success: true,
            message: "Todos retrieved successfully.",
            data: todos
        });
    } catch (error) {
        console.error("Error fetching todos:", error);
        res.status(500).json({
            success: false,
            message: "Unable to retrieve todos at this time."
        });
    }
};

const updateTodo = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
        return res.status(400).json({
            success: false,
            message: "The provided todo ID is invalid."
        });
    }

    const { title, description } = req.body || {};
    const updates = {};
    if (title !== undefined) {
        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Todo title must be a non-empty string."
            });
        }
        updates.title = title.trim();
    }
    if (description !== undefined) {
        if (description !== null && typeof description !== "string") {
            return res.status(400).json({
                success: false,
                message: "Todo description must be a string."
            });
        }
        updates.description = typeof description === "string" ? description.trim() : "";
    }
    if (Object.keys(updates).length === 0) {
        return res.status(400).json({
            success: false,
            message: "Provide a title or description to update."
        });
    }

    try {
        const updatedTodo = await Todo.findOneAndUpdate(
            { _id: id, owner: req.user.id },
            { $set: updates },
            { returnDocument: "after", runValidators: true }
        );
        if (!updatedTodo) {
            return res.status(404).json({
                success: false,
                message: "Todo not found."
            });
        }
        res.status(200).json({
            success: true,
            message: "Todo updated successfully.",
            data: updatedTodo
        });
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: "Todo validation failed.",
                details: error.message
            });
        }
        console.error("Error updating todo:", error);
        res.status(500).json({
            success: false,
            message: "Unable to update the todo at this time."
        });
    }
};

const updateStatus = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
        return res.status(400).json({
            success: false,
            message: "The provided todo ID is invalid."
        });
    }

    const { completed } = req.body || {};
    if (typeof completed !== "boolean") {
        return res.status(400).json({
            success: false,
            message: "The completed field must be a boolean."
        });
    }

    try {
        const updatedTodo = await Todo.findOneAndUpdate(
            { _id: id, owner: req.user.id },
            { $set: { completed } },
            { returnDocument: "after", runValidators: true }
        );
        if (!updatedTodo) {
            return res.status(404).json({
                success: false,
                message: "Todo not found."
            });
        }
        res.status(200).json({
            success: true,
            message: "Todo status updated successfully.",
            data: updatedTodo
        });
    } catch (error) {
        console.error("Error updating todo status:", error);
        res.status(500).json({
            success: false,
            message: "Unable to update the todo status at this time."
        });
    }
};

const deleteTodo = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
        return res.status(400).json({
            success: false,
            message: "The provided todo ID is invalid."
        });
    }

    try {
        const deletedTodo = await Todo.findOneAndDelete({ _id: id, owner: req.user.id });
        if (!deletedTodo) {
            return res.status(404).json({
                success: false,
                message: "Todo not found."
            });
        }
        res.status(200).json({
            success: true,
            message: "Todo deleted successfully.",
            data: { id: deletedTodo._id }
        });
    } catch (error) {
        console.error("Error deleting todo:", error);
        res.status(500).json({
            success: false,
            message: "Unable to delete the todo at this time."
        });
    }
};

module.exports = { addTodo, getTodos, updateTodo, updateStatus, deleteTodo };