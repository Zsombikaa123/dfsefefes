import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { apiSubscribe } from '../api/backend';

type Plan = 'basic' | 'standard' | 'premium';

const PLANS: { id: Plan; name: string; price: string; features: string[] }[] = [
  {
    id: 'basic',
    name: 'Basic',
    price: '$4.99/mo',
    features: ['HD streaming', '1 device at a time', 'Watch on phone & tablet'],
  },
  {
    id: 'standard',
    name: 'Standard',
    price: '$9.99/mo',
    features: ['Full HD streaming', '2 devices at a time', 'Watch on any device', 'Downloads'],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '$14.99/mo',
    features: ['4K Ultra HD + HDR', '4 devices at a time', 'Watch on any device', 'Downloads', 'Dolby Atmos'],
  },
];

export default function Subscribe() {
  const { user, refresh } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState<Plan | null>(null);
  const [error, setError] = useState('');

  const handleSubscribe = async (plan: Plan) => {
    const token = localStorage.getItem('token');
    if (!token) return;
    setLoading(plan);
    setError('');
    try {
      await apiSubscribe(token, plan);
      await refresh();
      navigate('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Subscription failed');
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-3">Choose Your Plan</h1>
      <p className="text-ps-muted text-center mb-10">
        Cancel anytime. No commitments. (Demo - no real charges)
      </p>

      {user?.subscription !== 'none' && (
        <div className="bg-ps-accent/20 border border-ps-accent text-center py-3 rounded mb-8">
          You are currently on the <strong className="uppercase">{user?.subscription}</strong> plan.
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-6">
        {PLANS.map((plan) => {
          const isCurrent = user?.subscription === plan.id;
          return (
            <div
              key={plan.id}
              className={`bg-ps-surface rounded-lg p-6 border-2 ${
                isCurrent ? 'border-ps-accent' : 'border-transparent'
              }`}
            >
              <h2 className="text-2xl font-bold mb-1">{plan.name}</h2>
              <div className="text-ps-accent text-2xl font-semibold mb-4">{plan.price}</div>
              <ul className="space-y-2 mb-6 text-sm text-ps-muted">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="text-ps-accent">&#10003;</span> {f}
                  </li>
                ))}
              </ul>
              <button
                disabled={loading === plan.id || isCurrent}
                onClick={() => handleSubscribe(plan.id)}
                className="w-full py-2.5 bg-ps-accent text-ps-bg font-semibold rounded hover:bg-ps-accentHover disabled:opacity-50"
              >
                {isCurrent
                  ? 'Current Plan'
                  : loading === plan.id
                  ? 'Processing...'
                  : 'Select'}
              </button>
            </div>
          );
        })}
      </div>

      {error && <div className="text-red-400 text-center mt-6">{error}</div>}
    </div>
  );
}
