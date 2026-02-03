const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const healthRoutes = require('./routes/health.routes');
const matchRoutes = require('./routes/match.routes');
const ingestionRoutes = require('./routes/ingestion.routes');
const analysisRoutes = require('./routes/analysis.routes');
const insightRoutes = require('./routes/insight.routes');
const reportRoutes = require('./routes/report.routes');
const teamRoutes = require('./routes/team.routes');
const esportsRoutes = require('./routes/esportsRoutes');

const { errorHandler } = require('./middleware/error.middleware');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Routes (Normalized to user request)
app.use('/api/health', healthRoutes);
app.use('/api/teams', teamRoutes);
app.use('/api/matches', matchRoutes);
app.use('/api/analyze', analysisRoutes);
app.use('/api/report', reportRoutes);

// Other endpoints
app.use('/api/ingest', ingestionRoutes);
app.use('/api/insights', insightRoutes);
app.use('/api/esports', esportsRoutes);

// Error Handling Middleware
app.use(errorHandler);

module.exports = app;
