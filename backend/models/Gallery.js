const mongoose = require('mongoose');
const gallerySchema = new mongoose.Schema({
  imageUrl: { type: String, required: [true, 'Image URL is required'] },
  caption: { type: String, trim: true },
  category: { type: String, enum: ['gym', 'events', 'members', 'trainers', 'facilities', 'other'], default: 'gym' },
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });
module.exports = mongoose.model('Gallery', gallerySchema);
