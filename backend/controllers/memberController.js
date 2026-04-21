const User = require('../models/User');
const { getPagination, generateCSV } = require('../utils/helpers');
exports.getMembers = async (req, res) => {
  try {
    const { page, limit, skip } = getPagination(req.query);
    const { search, status, sort } = req.query;
    let query = { role: { $in: ['user'] } };
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
      ];
    }
    if (status === 'active') query.isActive = true;
    if (status === 'inactive') query.isActive = false;
    let sortOption = { createdAt: -1 };
    if (sort === 'name') sortOption = { name: 1 };
    if (sort === 'newest') sortOption = { createdAt: -1 };
    if (sort === 'oldest') sortOption = { createdAt: 1 };
    const total = await User.countDocuments(query);
    const members = await User.find(query)
      .populate('membershipPlan')
      .sort(sortOption)
      .skip(skip)
      .limit(limit);
    res.json({
      success: true,
      members,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
exports.getMember = async (req, res) => {
  try {
    const member = await User.findById(req.params.id).populate('membershipPlan');
    if (!member) return res.status(404).json({ success: false, message: 'Member not found' });
    res.json({ success: true, member });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
exports.createMember = async (req, res) => {
  try {
    const { name, email, password, phone, gender, membershipPlan, membershipStart, membershipExpiry } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ success: false, message: 'Email already exists' });
    const member = await User.create({
      name, email, password: password || 'default123', phone, gender,
      membershipPlan, membershipStart, membershipExpiry, role: 'user',
    });
    const populated = await User.findById(member._id).populate('membershipPlan');
    res.status(201).json({ success: true, member: populated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
exports.updateMember = async (req, res) => {
  try {
    const updates = { ...req.body };
    if (updates.password) delete updates.password;
    const member = await User.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true }).populate('membershipPlan');
    if (!member) return res.status(404).json({ success: false, message: 'Member not found' });
    res.json({ success: true, member });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
exports.deleteMember = async (req, res) => {
  try {
    const member = await User.findByIdAndDelete(req.params.id);
    if (!member) return res.status(404).json({ success: false, message: 'Member not found' });
    res.json({ success: true, message: 'Member deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
exports.exportMembers = async (req, res) => {
  try {
    const members = await User.find({ role: 'user' }).populate('membershipPlan').lean();
    const csv = generateCSV(members, ['name', 'email', 'phone', 'gender', 'isActive', 'membershipPlan.name', 'membershipExpiry', 'createdAt']);
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=members.csv');
    res.send(csv);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
