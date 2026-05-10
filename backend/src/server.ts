import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import subscriptionRoutes from './routes/subscription.js';

const app = express();
const PORT = Number(process.env.PORT) || 4000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.use('/api/auth', authRoutes);
app.use('/api/subscription', subscriptionRoutes);

app.listen(PORT, () => {
  console.log(`Prime Slash backend running on http://localhost:${PORT}`);
});
