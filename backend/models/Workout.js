const mongoose = require('mongoose');
const workoutSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: [true, 'Workout name is required'], trim: true },
  exercises: [{
    name: { type: String, required: true },
    sets: { type: Number, default: 0 },
    reps: { type: Number, default: 0 },
    weight: { type: Number, default: 0 },
    duration: { type: Number, default: 0 },
    restTime: { type: Number, default: 60 },
  }],
  date: { type: Date, default: Date.now },
  duration: { type: Number, default: 0 },
  caloriesBurned: { type: Number, default: 0 },
  type: { type: String, enum: ['strength', 'cardio', 'flexibility', 'hiit', 'other'], default: 'strength' },
  notes: { type: String, trim: true },
  completed: { type: Boolean, default: false },
}, { timestamps: true });
workoutSchema.index({ userId: 1, date: -1 });
module.exports = mongoose.model('Workout', workoutSchema);
