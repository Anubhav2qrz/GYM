const Trainer = require('../models/Trainer');
const { getPagination, generateCSV } = require('../utils/helpers');
exports.getTrainers = async (req, res) => {
  try {
    const { page, limit, skip } = getPagination(req.query);
    const { search, status, sort } = req.query;
    let query = {};
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { specialization: { $regex: search, $options: 'i' } },
      ];
    }
    if (status === 'active') query.isActive = true;
    if (status === 'inactive') query.isActive = false;
    let sortOption = { createdAt: -1 };
    if (sort === 'name') sortOption = { name: 1 };
    if (sort === 'experience') sortOption = { experience: -1 };
    const total = await Trainer.countDocuments(query);
    const trainers = await Trainer.find(query).sort(sortOption).skip(skip).limit(limit);
    res.json({ success: true, trainers, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
exports.getTrainer = async (req, res) => {
  try {
    const trainer = await Trainer.findById(req.params.id);
    if (!trainer) return res.status(404).json({ success: false, message: 'Trainer not found' });
    res.json({ success: true, trainer });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
exports.createTrainer = async (req, res) => {
  try {
    const trainer = await Trainer.create(req.body);
    res.status(201).json({ success: true, trainer });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
exports.updateTrainer = async (req, res) => {
  try {
    const trainer = await Trainer.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!trainer) return res.status(404).json({ success: false, message: 'Trainer not found' });
    res.json({ success: true, trainer });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
exports.deleteTrainer = async (req, res) => {
  try {
    const trainer = await Trainer.findByIdAndDelete(req.params.id);
    if (!trainer) return res.status(404).json({ success: false, message: 'Trainer not found' });
    res.json({ success: true, message: 'Trainer deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
exports.exportTrainers = async (req, res) => {
  try {
    const trainers = await Trainer.find().lean();
    const csv = generateCSV(trainers, ['name', 'email', 'phone', 'specialization', 'experience', 'isActive', 'createdAt']);
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=trainers.csv');
    res.send(csv);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
