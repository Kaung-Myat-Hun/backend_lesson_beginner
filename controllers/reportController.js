const Order = require('../models/Order');

// @desc    Get daily report
// @route   GET /api/reports/daily?date=YYYY-MM-DD
// @access  Private/Admin
const getDailyReport = async (req, res) => {
    try {
        const { date } = req.query;

        if (!date) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a date in YYYY-MM-DD format'
            });
        }

        // Parse the date and create start and end of day
        const startDate = new Date(date);
        startDate.setHours(0, 0, 0, 0);

        const endDate = new Date(date);
        endDate.setHours(23, 59, 59, 999);

        // Get orders for the specified date
        const orders = await Order.find({
            createdAt: {
                $gte: startDate,
                $lte: endDate
            }
        }).populate('items.item', 'name category');

        // Calculate statistics
        const totalOrders = orders.length;
        const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);

        // Group by status
        const ordersByStatus = orders.reduce((acc, order) => {
            acc[order.status] = (acc[order.status] || 0) + 1;
            return acc;
        }, {});

        // Group by category
        const salesByCategory = {};
        orders.forEach(order => {
            order.items.forEach(item => {
                const category = item.item?.category || 'Uncategorized';
                if (!salesByCategory[category]) {
                    salesByCategory[category] = {
                        count: 0,
                        revenue: 0
                    };
                }
                salesByCategory[category].count += item.quantity;
                salesByCategory[category].revenue += item.price * item.quantity;
            });
        });

        res.json({
            success: true,
            data: {
                date: date,
                summary: {
                    totalOrders,
                    totalRevenue: totalRevenue.toFixed(2),
                    averageOrderValue: totalOrders > 0 ? (totalRevenue / totalOrders).toFixed(2) : 0
                },
                ordersByStatus,
                salesByCategory,
                orders: orders.map(order => ({
                    _id: order._id,
                    totalAmount: order.totalAmount,
                    status: order.status,
                    itemCount: order.items.length,
                    createdAt: order.createdAt
                }))
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get date range report
// @route   GET /api/reports/range?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD
// @access  Private/Admin
const getDateRangeReport = async (req, res) => {
    try {
        const { startDate, endDate } = req.query;

        if (!startDate || !endDate) {
            return res.status(400).json({
                success: false,
                message: 'Please provide both startDate and endDate in YYYY-MM-DD format'
            });
        }

        const start = new Date(startDate);
        start.setHours(0, 0, 0, 0);

        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);

        const orders = await Order.find({
            createdAt: {
                $gte: start,
                $lte: end
            }
        }).populate('items.item', 'name category');

        const totalOrders = orders.length;
        const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);

        const ordersByStatus = orders.reduce((acc, order) => {
            acc[order.status] = (acc[order.status] || 0) + 1;
            return acc;
        }, {});

        res.json({
            success: true,
            data: {
                startDate,
                endDate,
                summary: {
                    totalOrders,
                    totalRevenue: totalRevenue.toFixed(2),
                    averageOrderValue: totalOrders > 0 ? (totalRevenue / totalOrders).toFixed(2) : 0
                },
                ordersByStatus
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    getDailyReport,
    getDateRangeReport
};
