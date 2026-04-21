const Progress = require('../models/Progress');
exports.getProgress = async (req, res) => {
  try {
    const progress = await Progress.find({ userId: req.user._id }).sort({ date: -1 });
    res.json({ success: true, progress });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
exports.createProgress = async (req, res) => {
  try {
    const entry = await Progress.create({ ...req.body, userId: req.user._id });
    res.status(201).json({ success: true, progress: entry });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
exports.deleteProgress = async (req, res) => {
  try {
    const entry = await Progress.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!entry) return res.status(404).json({ success: false, message: 'Entry not found' });
    res.json({ success: true, message: 'Progress entry deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
