const labels = { database: 'Database', queue: 'Queue', runner: 'Code runner' };

export function StatusCard({ loading, failed, health }) {
  if (loading) return <p className="mt-6">Checking services…</p>;
  if (failed) {
    return (
      <p role="alert" className="mt-6 text-red-700">
        The server could not be reached. Please try again in a moment.
      </p>
    );
  }
  return (
    <ul className="mt-6 divide-y rounded border border-slate-200">
      {Object.entries(health.services).map(([name, status]) => (
        <li key={name} className="flex justify-between p-3">
          <span>{labels[name]}</span>
          <span className={status === 'up' ? 'text-green-700' : 'text-red-700'}>
            {status === 'up' ? 'Working' : 'Not available'}
          </span>
        </li>
      ))}
    </ul>
  );
}
