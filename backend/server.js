console.log("🔥 server.js file loaded");
require('./db-init');

const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

/* ====== HEALTH CHECK ====== */
app.get('/', (req, res) => {
  res.send('GearGuard is running. Backend running');
});

// Test DB connection
app.get('/test-db', (req, res) => {
  db.query('SHOW TABLES', (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json(result);
  });
});

/* ====== FETCH EQUIPMENT ====== */
app.get('/equipment', (req, res) => {
  db.query('SELECT * FROM equipment', (err, rows) => {
    if (err) return res.status(500).json({ error: err });
    res.json(rows);
  });
});

/* ====== CREATE MAINTENANCE REQUEST (CORRECTIVE) ====== */
app.post('/maintenance', (req, res) => {
  const { subject, type, equipment_id, assigned_to } = req.body;

  if (!subject || !type || !equipment_id) {
    return res.status(400).json({ error: 'Subject, type, and equipment are required' });
  }

  // Auto-fill team & default technician
  db.query('SELECT team_id, technician_id FROM equipment WHERE id = ?', [equipment_id], (err, rows) => {
    if (err || rows.length === 0) return res.status(400).json({ error: 'Invalid equipment' });

    const team_id = rows[0].team_id;
    const assigned = assigned_to || rows[0].technician_id || null;

    db.query(
      'INSERT INTO maintenance_requests (subject,type,equipment_id,team_id,assigned_to) VALUES (?,?,?,?,?)',
      [subject, type, equipment_id, team_id, assigned],
      (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.status(201).json({ message: 'Maintenance request created', request_id: result.insertId });
      }
    );
  });
});

/* ====== CREATE PREVENTIVE MAINTENANCE REQUEST ====== */
app.post('/maintenance/preventive', (req, res) => {
  const { subject, equipment_id, scheduled_date } = req.body;

  if (!subject || !equipment_id || !scheduled_date) {
    return res.status(400).json({ error: 'Subject, equipment, and scheduled_date are required' });
  }

  db.query('SELECT team_id, technician_id FROM equipment WHERE id = ?', [equipment_id], (err, rows) => {
    if (err || rows.length === 0) return res.status(400).json({ error: 'Invalid equipment' });

    const team_id = rows[0].team_id;
    const assigned = rows[0].technician_id;

    db.query(
      'INSERT INTO maintenance_requests (subject,type,equipment_id,team_id,assigned_to,scheduled_date) VALUES (?,?,?,?,?,?)',
      [subject, 'preventive', equipment_id, team_id, assigned, scheduled_date],
      (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.status(201).json({ message: 'Preventive maintenance request created', request_id: result.insertId });
      }
    );
  });
});

/* ====== FETCH ALL MAINTENANCE REQUESTS ====== */
app.get('/maintenance', (req, res) => {
  db.query('SELECT * FROM maintenance_requests', (err, rows) => {
    if (err) return res.status(500).json({ error: err });
    res.json(rows);
  });
});

/* ====== FETCH PREVENTIVE REQUESTS FOR CALENDAR ====== */
app.get('/maintenance/calendar', (req, res) => {
  db.query("SELECT * FROM maintenance_requests WHERE type='preventive'", (err, rows) => {
    if (err) return res.status(500).json({ error: err });
    res.json(rows);
  });
});

/* ====== UPDATE REQUEST STATUS (KANBAN DRAG & DROP) ====== */
app.patch('/maintenance/:id/status', (req, res) => {
  const { status, duration } = req.body; // duration in hours
  const requestId = req.params.id;

  db.query(
    'UPDATE maintenance_requests SET status = ?, duration = ? WHERE id = ?',
    [status, duration || null, requestId],
    (err) => {
      if (err) return res.status(500).json({ error: err });

      // Scrap logic: mark equipment unusable
      if (status === 'scrap') {
        db.query('SELECT equipment_id FROM maintenance_requests WHERE id = ?', [requestId], (err, rows) => {
          if (!err && rows.length > 0) {
            const equipment_id = rows[0].equipment_id;
            db.query('UPDATE equipment SET is_scrapped = TRUE WHERE id = ?', [equipment_id]);
          }
        });
      }

      res.json({ message: 'Status updated' });
    }
  );
});

/* ====== FETCH REQUESTS FOR SPECIFIC EQUIPMENT ====== */
app.get('/equipment/:id/requests', (req, res) => {
  db.query('SELECT * FROM maintenance_requests WHERE equipment_id=?', [req.params.id], (err, rows) => {
    if (err) return res.status(500).json({ error: err });
    res.json(rows);
  });
});

/* ====== FETCH REQUESTS FOR SPECIFIC TEAM ====== */
app.get('/team/:id/requests', (req, res) => {
  db.query('SELECT * FROM maintenance_requests WHERE team_id=?', [req.params.id], (err, rows) => {
    if (err) return res.status(500).json({ error: err });
    res.json(rows);
  });
});

/* ====== ANALYTICS: REQUESTS PER TEAM ====== */
app.get('/analytics/requests-per-team', (req, res) => {
  db.query('SELECT team_id, COUNT(*) AS count FROM maintenance_requests GROUP BY team_id', (err, rows) => {
    if (err) return res.status(500).json({ error: err });
    res.json(rows);
  });
});

/* ====== START SERVER ====== */
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
