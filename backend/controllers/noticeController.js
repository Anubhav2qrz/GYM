const Notice = require('../models/Notice');
exports.getNotices = async (req, res) => {
  try {
    const { active } = req.query;
    let query = {};
    if (active === 'true') query.isActive = true;
    const notices = await Notice.find(query).populate('createdBy', 'name').sort({ createdAt: -1 });
    res.json({ success: true, notices });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
exports.createNotice = async (req, res) => {
  try {
    const notice = await Notice.create({ ...req.body, createdBy: req.user._id });
    const populated = await Notice.findById(notice._id).populate('createdBy', 'name');
    res.status(201).json({ success: true, notice: populated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
exports.updateNotice = async (req, res) => {
  try {
    const notice = await Notice.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
      .populate('createdBy', 'name');
    if (!notice) return res.status(404).json({ success: false, message: 'Notice not found' });
    res.json({ success: true, notice });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
exports.deleteNotice = async (req, res) => {
  try {
    const notice = await Notice.findByIdAndDelete(req.params.id);
    if (!notice) return res.status(404).json({ success: false, message: 'Notice not found' });
    res.json({ success: true, message: 'Notice deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
