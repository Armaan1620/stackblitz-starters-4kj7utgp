import express from 'express';
import { pool } from '../db.js';

const router = express.Router();

/*
  GET /api/assets
  Returns a list of assets from the database.
*/
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM assets');
    res.json(result.rows);
  } catch (err) {
    res
      .status(500)
      .json({ error: 'Failed to fetch assets', details: err.message });
  }
});

export default router;
