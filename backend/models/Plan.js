const mongoose = require('mongoose');
const planSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Plan name is required'], trim: true },
  duration: { type: Number, required: [true, 'Duration is required'] },
  durationType: { type: String, enum: ['days', 'months', 'years'], default: 'months' },
  price: { type: Number, required: [true, 'Price is required'] },
  features: [{ type: String }],
  description: { type: String, trim: true },
  isPopular: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
  maxMembers: { type: Number, default: 0 },
  category: { type: String, enum: ['basic', 'standard', 'premium', 'vip'], default: 'basic' },
}, { timestamps: true });
module.exports = mongoose.model('Plan', planSchema);
