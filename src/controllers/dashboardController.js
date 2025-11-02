import Lead from "../models/leadModel.js";

// ✅ Enhanced Dashboard Analytics
export const getDashboardData = async (req, res) => {
  try {
    const userId = req.user._id;
    const totalLeads = await Lead.countDocuments({ createdBy: userId });

    // Count by status (Prospect, Negotiation, Closed)
    const statusCounts = await Lead.aggregate([
      { $match: { createdBy: userId } },
      { $group: { _id: "$status", count: { $sum: 1 } } }
    ]);

    // Conversion rate (Closed / Total)
    const convertedCount = await Lead.countDocuments({ status: "Closed", createdBy: userId });
    const conversionRate = totalLeads > 0 ? ((convertedCount / totalLeads) * 100).toFixed(2) : 0;

    // Recent leads
    const recentLeads = await Lead.find({ createdBy: userId }).sort({ createdAt: -1 }).limit(5);

    // Filter for today's leads
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);
    const todayLeads = await Lead.countDocuments({
      createdBy: userId,
      createdAt: { $gte: startOfDay, $lte: endOfDay }
    });

    // Filter for this week's leads (last 7 days)
    const lastWeek = new Date();
    lastWeek.setDate(lastWeek.getDate() - 7);
    const weekLeads = await Lead.countDocuments({
      createdBy: userId,
      createdAt: { $gte: lastWeek }
    });

    res.json({
      totalLeads,
      statusCounts,
      recentLeads,
      todayLeads,
      weekLeads,
      conversionRate: `${conversionRate}%`
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch dashboard data", error: error.message });
  }
};
// ✅ Leads by Month (for charts)
export const getMonthlyLeads = async (req, res) => {
  try {
    const userId = req.user._id;
    const leadsByMonth = await Lead.aggregate([
      { $match: { createdBy: userId } },
      {
        $group: {
          _id: { $month: "$createdAt" },
          count: { $sum: 1 },
        },
      },
      { $sort: { "_id": 1 } },
    ]);

    // Convert month number → readable month name
    const monthNames = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];

    const formatted = leadsByMonth.map(item => ({
      month: monthNames[item._id - 1],
      count: item.count
    }));

    res.json(formatted);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch monthly leads", error: error.message });
  }
};
