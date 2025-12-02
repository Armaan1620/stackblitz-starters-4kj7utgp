import express from 'express';
import { pool } from '../db.js';

const router = express.Router();

/*
  GET /api/devices
  Returns a list of devices from the database.
*/
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM devices');
    res.json(result.rows);
  } catch (err) {
    res
      .status(500)
      .json({ error: 'Failed to fetch devices', details: err.message });
  }
});

export default router;
