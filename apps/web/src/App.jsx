import { useEffect, useState } from 'react';
import { fetchHealth } from './health.js';
import { StatusCard } from './StatusCard.jsx';

export function App() {
  const [state, setState] = useState({ loading: true });

  useEffect(() => {
    const controller = new AbortController();
    fetchHealth(controller.signal)
      .then((health) => setState({ health }))
      .catch(() => {
        if (!controller.signal.aborted) setState({ failed: true });
      });
    return () => controller.abort();
  }, []);

  return (
    <main className="mx-auto max-w-xl p-8 text-slate-900">
      <h1 className="text-3xl font-bold">Code Judge</h1>
      <p className="mt-2 text-slate-600">The platform is being built. Current system status:</p>
      <StatusCard {...state} />
    </main>
  );
}
