const dotenv = require('dotenv');
// Load environment variables immediately
dotenv.config();

const app = require('./app');

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`[ShadowScan] Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
