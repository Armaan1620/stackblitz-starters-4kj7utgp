import express from 'express';
import cors from 'cors';

import devicesRoute from './routes/devices.js';
import assetsRoute from './routes/assets.js';

const app = express();
app.use(cors());
app.use(express.json());

/*
  Register API routes
*/
app.use('/api/devices', devicesRoute);
app.use('/api/assets', assetsRoute);

/*
  Root endpoint to confirm server is running
*/
app.get('/', (req, res) => {
  res.json({ message: 'Express + Neon API is running' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
