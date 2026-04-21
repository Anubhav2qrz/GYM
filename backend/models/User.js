const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const userSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Name is required'], trim: true },
  email: { type: String, required: [true, 'Email is required'], unique: true, lowercase: true, trim: true },
  password: { type: String, required: [true, 'Password is required'], minlength: 6, select: false },
  role: { type: String, enum: ['user', 'admin', 'trainer'], default: 'user' },
  phone: { type: String, trim: true },
  avatar: { type: String, default: '' },
  gender: { type: String, enum: ['male', 'female', 'other', ''], default: '' },
  dateOfBirth: { type: Date },
  address: { type: String, trim: true },
  emergencyContact: { type: String, trim: true },
  membershipPlan: { type: mongoose.Schema.Types.ObjectId, ref: 'Plan' },
  membershipStart: { type: Date },
  membershipExpiry: { type: Date },
  isActive: { type: Boolean, default: true },
  goals: { type: String, trim: true },
  height: { type: Number },
  weight: { type: Number },
  resetPasswordToken: String,
  resetPasswordExpire: Date,
}, { timestamps: true });
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};
module.exports = mongoose.model('User', userSchema);
