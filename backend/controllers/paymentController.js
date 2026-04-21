const Payment = require('../models/Payment');
const User = require('../models/User');
const { getPagination, generateCSV } = require('../utils/helpers');
exports.createPayment = async (req, res) => {
  try {
    const { userId, planId, amount, method, status, transactionId, description } = req.body;
    const receiptNumber = 'RCP-' + Date.now();
    const payment = await Payment.create({
      userId, planId, amount, method, status, transactionId, description, receiptNumber,
    });
    if (planId) {
      const Plan = require('../models/Plan');
      const plan = await Plan.findById(planId);
      if (plan) {
        const start = new Date();
        const expiry = new Date();
        if (plan.durationType === 'months') expiry.setMonth(expiry.getMonth() + plan.duration);
        else if (plan.durationType === 'days') expiry.setDate(expiry.getDate() + plan.duration);
        else if (plan.durationType === 'years') expiry.setFullYear(expiry.getFullYear() + plan.duration);
        await User.findByIdAndUpdate(userId, {
          membershipPlan: planId, membershipStart: start, membershipExpiry: expiry,
        });
      }
    }
    const populated = await Payment.findById(payment._id).populate('userId', 'name email').populate('planId', 'name');
    res.status(201).json({ success: true, payment: populated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
exports.getPayments = async (req, res) => {
  try {
    const { page, limit, skip } = getPagination(req.query);
    const { search, status, method } = req.query;
    let query = {};
    if (status) query.status = status;
    if (method) query.method = method;
    const total = await Payment.countDocuments(query);
    const payments = await Payment.find(query)
      .populate('userId', 'name email')
      .populate('planId', 'name price')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
    res.json({ success: true, payments, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
exports.getMyPayments = async (req, res) => {
  try {
    const payments = await Payment.find({ userId: req.user._id })
      .populate('planId', 'name price').sort({ createdAt: -1 });
    res.json({ success: true, payments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
exports.exportPayments = async (req, res) => {
  try {
    const payments = await Payment.find().populate('userId', 'name email').populate('planId', 'name').lean();
    const csv = generateCSV(payments, ['receiptNumber', 'userId.name', 'planId.name', 'amount', 'method', 'status', 'date']);
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=payments.csv');
    res.send(csv);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
