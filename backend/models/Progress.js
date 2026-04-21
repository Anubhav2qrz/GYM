const mongoose = require('mongoose');
const progressSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  weight: { type: Number },
  bodyFat: { type: Number },
  muscleMass: { type: Number },
  chest: { type: Number },
  waist: { type: Number },
  hips: { type: Number },
  arms: { type: Number },
  thighs: { type: Number },
  date: { type: Date, default: Date.now },
  notes: { type: String, trim: true },
  photo: { type: String },
}, { timestamps: true });
progressSchema.index({ userId: 1, date: -1 });
module.exports = mongoose.model('Progress', progressSchema);
