function EmptyState() {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-10 text-center">
      <h2 className="text-2xl font-semibold text-white mb-2">
        No Incidents Found
      </h2>

      <p className="text-gray-400">
        Create your first incident to start tracking issues.
      </p>
    </div>
  );
}

export default EmptyState;