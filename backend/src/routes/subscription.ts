import { Router } from 'express';
import { db, UserRow } from '../db.js';
import { requireAuth, AuthedRequest } from '../auth.js';

const router = Router();

const VALID_PLANS = ['basic', 'standard', 'premium'] as const;
type Plan = (typeof VALID_PLANS)[number];

router.post('/', requireAuth, (req: AuthedRequest, res) => {
  const { plan } = req.body || {};
  if (!VALID_PLANS.includes(plan)) {
    return res.status(400).json({ error: 'Invalid plan' });
  }
  db.prepare('UPDATE users SET subscription = ? WHERE id = ?').run(plan as Plan, req.userId);
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.userId) as UserRow;
  res.json({
    success: true,
    user: { id: user.id, email: user.email, name: user.name, subscription: user.subscription },
  });
});

router.delete('/', requireAuth, (req: AuthedRequest, res) => {
  db.prepare("UPDATE users SET subscription = 'none' WHERE id = ?").run(req.userId);
  res.json({ success: true });
});

export default router;
