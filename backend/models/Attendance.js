const mongoose = require('mongoose');
const attendanceSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, default: Date.now },
  checkIn: { type: Date },
  checkOut: { type: Date },
  type: { type: String, enum: ['gym', 'class', 'personal_training'], default: 'gym' },
  duration: { type: Number, default: 0 },
  notes: { type: String, trim: true },
}, { timestamps: true });
attendanceSchema.index({ userId: 1, date: 1 });
module.exports = mongoose.model('Attendance', attendanceSchema);
