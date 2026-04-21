const mongoose = require('mongoose');
const paymentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  planId: { type: mongoose.Schema.Types.ObjectId, ref: 'Plan' },
  amount: { type: Number, required: [true, 'Amount is required'] },
  method: { type: String, enum: ['cash', 'card', 'upi', 'bank_transfer', 'online'], default: 'cash' },
  status: { type: String, enum: ['paid', 'pending', 'failed', 'refunded'], default: 'paid' },
  transactionId: { type: String, trim: true },
  description: { type: String, trim: true },
  date: { type: Date, default: Date.now },
  receiptNumber: { type: String, trim: true },
}, { timestamps: true });
paymentSchema.index({ userId: 1 });
module.exports = mongoose.model('Payment', paymentSchema);
