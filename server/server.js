/**
 * UniSync Express Server - Main Application Entry Point
 * 
 * UniSync is a comprehensive university club management system that provides
 * real-time communication, event management, and administrative tools for
 * university clubs and organizations.
 * 
 * Features:
 * - User authentication and authorization
 * - Club management and membership
 * - Event creation and RSVP system
 * - Real-time chat and announcements
 * - Position-based permissions
 * - Executive board management
 * 
 * Author: M.Sameer Saadi
 * Version: 1.0.0
 * Environment: Node.js with Express.js
 */

// ── DEPENDENCIES AND CONFIGURATION ────────────────────────────────────────

require('dotenv').config();  // Load environment variables
const express     = require('express');
const cors        = require('cors');
const path        = require('path');
const compression = require('compression');

const app = express();

// ── MIDDLEWARE CONFIGURATION ───────────────────────────────────────────────

// Enable gzip compression for better performance
app.use(compression());

// Enable Cross-Origin Resource Sharing for all origins
app.use(cors({ origin: '*' }));

// Parse JSON request bodies with increased limit for file uploads
app.use(express.json({ limit: '10mb' }));

// ── STATIC FILE SERVING ─────────────────────────────────────────────────────

// Serve static frontend files from the parent directory
// The server folder is inside UNISYNC/server, so frontend is one level up
app.use(express.static(path.join(__dirname, '..')));

// ── API Routes ────────────────────────────────────────────────────────────
app.use('/api/auth',          require('./routes/auth'));
app.use('/api/clubs',         require('./routes/clubs'));
app.use('/api/events',        require('./routes/events'));
app.use('/api/positions',     require('./routes/positions'));
app.use('/api/announcements', require('./routes/announcements'));
app.use('/api/chat',          require('./routes/chat'));
app.use('/api/user',          require('./routes/user'));
app.use('/api/executive',     require('./routes/executive'));

// ── Real-time SSE Route ───────────────────────────────────────────────────
const { router: realtimeRouter } = require('./routes/realtime');
app.use('/api/realtime',      realtimeRouter);

// ── Health check ──────────────────────────────────────────────────────────
app.get('/api/health', (_req, res) => res.json({ status: 'ok', app: 'UniSync API' }));

// ── Fallback: serve login.html for any non-API route ─────────────────────
app.get('*', (req, res) => {
  if (!req.path.startsWith('/api')) {
    res.sendFile(path.join(__dirname, '..', 'login.html'));
  }
});

const PORT = process.env.PORT || 3001;
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`\n✅ UniSync API running at http://localhost:${PORT}`);
    console.log(`   Frontend:  http://localhost:${PORT}/login.html`);
    console.log(`   Health:    http://localhost:${PORT}/api/health\n`);
  });
}

// Export for Vercel serverless function
module.exports = app;
