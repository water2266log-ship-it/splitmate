import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import groups from './routes/groups.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/groups', groups);
app.use((req, res) => res.status(404).json({ error: 'Route not found' }));
app.use((err, req, res, next) => {
  const bad = err.name === 'ValidationError' || err.name === 'CastError' || err.type === 'entity.parse.failed';
  if (!bad) console.error(err);
  res.status(bad ? 400 : 500).json({ error: bad ? err.message : 'Something went wrong' });
});

try {
  await mongoose.connect(process.env.MONGO_URI);
  const port = process.env.PORT || 5000;
  app.listen(port, () => console.log(`API on http://localhost:${port}`));
} catch (err) {
  console.error('Database connection failed:', err.message);
  process.exit(1);
}
