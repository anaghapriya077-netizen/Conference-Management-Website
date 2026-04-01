const mongoose = require("mongoose");

const ParticipantSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    gender: { type: String },
    state: { type: String },
    district: { type: String },
    conference: { type: String },
    regDate: { type: Date, default: Date.now },
    
});

module.exports = mongoose.model("Participant", ParticipantSchema);
