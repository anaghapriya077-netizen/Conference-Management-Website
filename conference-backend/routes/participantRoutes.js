const express = require("express");
const router = express.Router();
const Participant = require("../models/participant"); // Import the model

// POST: Register a new participant
// This will be accessible at: http://localhost:5000/api/register
router.post("/register", async (req, res) => {
    try {
        const { name, email, phone } = req.body;

        // 1. Create a new instance of the Participant
        const newParticipant = new Participant({ name, email, phone });

        // 2. Save to MongoDB
        await newParticipant.save();

        res.status(201).json({ message: "Participant registered successfully! ✅" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Registration failed. Email might already exist." });
    }
});

module.exports = router;