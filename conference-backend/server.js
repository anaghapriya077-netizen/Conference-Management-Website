const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

// 1. IMPORT THE MODEL FROM YOUR FILE
const Participant = require("./models/participant"); 

const app = express();
app.use(cors());
app.use(express.json());

// 2. DATABASE CONNECTION
const mongoURI = process.env.MONGO_URI || "mongodb+srv://admin:admin123@cluster0.esrgqfe.mongodb.net/conferenceDB";
mongoose.connect(mongoURI)
    .then(() => console.log("✅ MongoDB Connected Successfully"))
    .catch(err => console.log("❌ MongoDB Connection Error:", err));

// 3. ROUTES

// Registration Route
app.post("/api/register", async (req, res) => {
    try {
        const { name, email, password, gender, state, district, conference } = req.body;
        const existing = await Participant.findOne({ email });
        if (existing) return res.status(400).send("Email already exists ❌");

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newParticipant = new Participant({
            name, email, password: hashedPassword, gender, state, district, conference
        });

        await newParticipant.save();
        res.send("Registration Successful ✅");
    } catch (err) {
        res.status(500).send("Error saving to database ❌");
    }
});

// Login Route
app.post("/api/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await Participant.findOne({ email });
        if (!user) return res.status(400).send("User not found ❌");

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).send("Invalid credentials ❌");

        const token = jwt.sign({ id: user._id }, "YOUR_SECRET_KEY", { expiresIn: "1h" });
        res.json({ message: "Login Successful ✅", token, user: { name: user.name } });
    } catch (err) {
        res.status(500).send("Server Error ❌");
    }
});

// Admin Route
app.get("/api/participants", async (req, res) => {
    const participants = await Participant.find().sort({ regDate: -1 });
    res.json(participants);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server started on http://localhost:${PORT}`));