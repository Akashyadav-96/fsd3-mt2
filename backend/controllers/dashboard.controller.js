const Complaint = require('../models/Complaint');

// @desc    Get dashboard complaint statistics and recent complaints
// @route   GET /api/dashboard
const getDashboardStats = async (req, res) => {
  try {
    const [total, pending, inProgress, resolved, recentComplaints] = await Promise.all([
      Complaint.countDocuments(),
      Complaint.countDocuments({ status: 'Pending' }),
      Complaint.countDocuments({ status: 'In Progress' }),
      Complaint.countDocuments({ status: 'Resolved' }),
      Complaint.find().sort({ createdAt: -1 }).limit(5),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        total,
        pending,
        inProgress,
        resolved,
        recentComplaints,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Server error while fetching dashboard statistics',
    });
  }
};

module.exports = { getDashboardStats };
