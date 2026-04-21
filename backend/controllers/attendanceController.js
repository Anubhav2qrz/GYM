const Attendance = require('../models/Attendance');
const { getPagination, generateCSV } = require('../utils/helpers');
exports.markAttendance = async (req, res) => {
  try {
    const { type, notes } = req.body;
    const userId = req.body.userId || req.user._id;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    let attendance = await Attendance.findOne({ userId, date: { $gte: today, $lt: tomorrow } });
    if (attendance && !attendance.checkOut) {
      attendance.checkOut = new Date();
      attendance.duration = Math.round((attendance.checkOut - attendance.checkIn) / 60000);
      await attendance.save();
      return res.json({ success: true, message: 'Checked out successfully', attendance });
    }
    if (attendance && attendance.checkOut) {
      return res.status(400).json({ success: false, message: 'Already checked in and out today' });
    }
    attendance = await Attendance.create({
      userId, date: new Date(), checkIn: new Date(), type: type || 'gym', notes,
    });
    res.status(201).json({ success: true, message: 'Checked in successfully', attendance });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
exports.getAttendance = async (req, res) => {
  try {
    const { page, limit, skip } = getPagination(req.query);
    const { startDate, endDate, userId } = req.query;
    let query = {};
    if (req.user.role !== 'admin') {
      query.userId = req.user._id;
    } else if (userId) {
      query.userId = userId;
    }
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }
    const total = await Attendance.countDocuments(query);
    const attendance = await Attendance.find(query)
      .populate('userId', 'name email')
      .sort({ date: -1 })
      .skip(skip)
      .limit(limit);
    res.json({ success: true, attendance, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
exports.getAttendanceStats = async (req, res) => {
  try {
    const userId = req.user.role === 'admin' ? req.query.userId : req.user._id;
    const thisMonth = new Date();
    thisMonth.setDate(1);
    thisMonth.setHours(0, 0, 0, 0);
    const query = userId ? { userId } : {};
    const totalDays = await Attendance.countDocuments(query);
    const thisMonthDays = await Attendance.countDocuments({ ...query, date: { $gte: thisMonth } });
    let streak = 0;
    if (userId) {
      const records = await Attendance.find({ userId }).sort({ date: -1 }).limit(60);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      for (let i = 0; i < 60; i++) {
        const checkDate = new Date(today);
        checkDate.setDate(checkDate.getDate() - i);
        const found = records.find(r => {
          const rd = new Date(r.date);
          rd.setHours(0, 0, 0, 0);
          return rd.getTime() === checkDate.getTime();
        });
        if (found) streak++;
        else if (i > 0) break;
      }
    }
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayEnd = new Date(todayStart);
    todayEnd.setDate(todayEnd.getDate() + 1);
    const todayCount = await Attendance.countDocuments({ ...query, date: { $gte: todayStart, $lt: todayEnd } });
    res.json({ success: true, stats: { totalDays, thisMonthDays, streak, todayCount } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
exports.exportAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find().populate('userId', 'name email').lean();
    const csv = generateCSV(attendance, ['userId.name', 'userId.email', 'date', 'checkIn', 'checkOut', 'duration', 'type']);
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=attendance.csv');
    res.send(csv);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
