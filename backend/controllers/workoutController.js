const Workout = require('../models/Workout');
const { getPagination } = require('../utils/helpers');
exports.getWorkouts = async (req, res) => {
  try {
    const { page, limit, skip } = getPagination(req.query);
    const { type, startDate, endDate } = req.query;
    let query = { userId: req.user._id };
    if (type) query.type = type;
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }
    const total = await Workout.countDocuments(query);
    const workouts = await Workout.find(query).sort({ date: -1 }).skip(skip).limit(limit);
    res.json({ success: true, workouts, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
exports.createWorkout = async (req, res) => {
  try {
    const workout = await Workout.create({ ...req.body, userId: req.user._id });
    res.status(201).json({ success: true, workout });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
exports.updateWorkout = async (req, res) => {
  try {
    const workout = await Workout.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id }, req.body, { new: true, runValidators: true }
    );
    if (!workout) return res.status(404).json({ success: false, message: 'Workout not found' });
    res.json({ success: true, workout });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
exports.deleteWorkout = async (req, res) => {
  try {
    const workout = await Workout.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!workout) return res.status(404).json({ success: false, message: 'Workout not found' });
    res.json({ success: true, message: 'Workout deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
exports.getWorkoutStats = async (req, res) => {
  try {
    const totalWorkouts = await Workout.countDocuments({ userId: req.user._id });
    const totalCalories = await Workout.aggregate([
      { $match: { userId: req.user._id } },
      { $group: { _id: null, total: { $sum: '$caloriesBurned' }, totalDuration: { $sum: '$duration' } } },
    ]);
    res.json({
      success: true,
      stats: {
        totalWorkouts,
        totalCalories: totalCalories[0]?.total || 0,
        totalDuration: totalCalories[0]?.totalDuration || 0,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
