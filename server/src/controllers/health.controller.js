// Health Controller
exports.getHealth = (req, res) => {
    res.status(200).json({
        success: true,
        status: 'UP',
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV
    });
};
