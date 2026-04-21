const mongoose = require('mongoose');
const trainerSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Name is required'], trim: true },
  email: { type: String, trim: true, lowercase: true },
  phone: { type: String, trim: true },
  specialization: { type: String, required: [true, 'Specialization is required'], trim: true },
  experience: { type: Number, default: 0 },
  bio: { type: String, trim: true },
  avatar: { type: String, default: '' },
  certifications: [{ type: String }],
  schedule: { type: String, trim: true },
  salary: { type: Number },
  isActive: { type: Boolean, default: true },
  rating: { type: Number, default: 0, min: 0, max: 5 },
  socialMedia: {
    instagram: String,
    twitter: String,
    linkedin: String,
  },
}, { timestamps: true });
module.exports = mongoose.model('Trainer', trainerSchema);
