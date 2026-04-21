const User = require('../models/User');
const Payment = require('../models/Payment');
const Attendance = require('../models/Attendance');
const Trainer = require('../models/Trainer');
const Plan = require('../models/Plan');
exports.getDashboardStats = async (req, res) => {
  try {
    const totalMembers = await User.countDocuments({ role: 'user' });
    const activeMembers = await User.countDocuments({ role: 'user', isActive: true });
    const totalTrainers = await Trainer.countDocuments();
    const activePlans = await Plan.countDocuments({ isActive: true });
    const totalRevenue = await Payment.aggregate([
      { $match: { status: 'paid' } },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]);
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayEnd = new Date(todayStart);
    todayEnd.setDate(todayEnd.getDate() + 1);
    const todayAttendance = await Attendance.countDocuments({ date: { $gte: todayStart, $lt: todayEnd } });
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
    const monthlyRevenue = await Payment.aggregate([
      { $match: { status: 'paid', date: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: { month: { $month: '$date' }, year: { $year: '$date' } },
          total: { $sum: '$amount' },
          count: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);
    const recentMembers = await User.find({ role: 'user' })
      .populate('membershipPlan')
      .sort({ createdAt: -1 })
      .limit(5);
    const monthlyAttendance = await Attendance.aggregate([
      { $match: { date: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: { month: { $month: '$date' }, year: { $year: '$date' } },
          count: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);
    const expiringSoon = await User.countDocuments({
      role: 'user',
      membershipExpiry: { $gte: new Date(), $lte: nextWeek },
    });
    res.json({
      success: true,
      stats: {
        totalMembers,
        activeMembers,
        totalTrainers,
        activePlans,
        totalRevenue: totalRevenue[0]?.total || 0,
        todayAttendance,
        monthlyRevenue,
        monthlyAttendance,
        recentMembers,
        expiringSoon,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
