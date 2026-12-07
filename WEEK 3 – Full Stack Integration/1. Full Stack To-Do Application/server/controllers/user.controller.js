const User = require("../model/user.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const registerUser = async (req, res) => {
    try {
        const { username, email, password } = req.body || {};
        if (
            typeof username !== "string" || !username.trim() ||
            typeof email !== "string" || !email.trim() ||
            typeof password !== "string" || !password.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Username, email, and password are required."
            });
        }

        const trimmedUsername = username.trim();
        const normalizedEmail = email.toLowerCase().trim();

        if (!EMAIL_REGEX.test(normalizedEmail)) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid email address."
            });
        }

        const existingUser = await User.findOne({
            $or: [{ email: normalizedEmail }, { username: trimmedUsername }]
        });
        if (existingUser) {
            const message = existingUser.email === normalizedEmail
                ? "An account with this email already exists."
                : "This username is already taken.";
            return res.status(409).json({
                success: false,
                message
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({ username: trimmedUsername, email: normalizedEmail, password: hashedPassword });
        await user.save();

        res.status(201).json({
            success: true,
            message: "User registered successfully.",
            data: null
        });
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: "User validation failed.",
                details: error.message
            });
        }
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "An account with this email or username already exists."
            });
        }
        console.error("Error registering user:", error);
        res.status(500).json({
            success: false,
            message: "Unable to register the user at this time."
        });
    }
};

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body || {};
        if (typeof email !== "string" || !email.trim() || typeof password !== "string" || !password) {
            return res.status(400).json({
                success: false,
                message: "A valid email and password are required."
            });
        }

        if (!process.env.JWT_SECRET) {
            console.error("JWT_SECRET is not configured.");
            return res.status(500).json({
                success: false,
                message: "Authentication is temporarily unavailable."
            });
        }

        const normalizedEmail = email.toLowerCase().trim();
        const user = await User.findOne({ email: normalizedEmail });
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });
        res.status(200).json({
            success: true,
            message: "Login successful.",
            data: {
                token,
                tokenType: "Bearer",
                expiresIn: "1h"
            }
        });
    } catch (error) {
        console.error("Error logging in user:", error);
        res.status(500).json({
            success: false,
            message: "Unable to log in at this time."
        });
    }
};

const getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User profile not found."
            });
        }
        res.status(200).json({
            success: true,
            message: "User profile retrieved successfully.",
            data: user
        });
    } catch (error) {
        console.error("Error retrieving user profile:", error);
        res.status(500).json({
            success: false,
            message: "Unable to retrieve the user profile at this time."
        });
    }
};

module.exports = {registerUser, loginUser, getUserProfile};