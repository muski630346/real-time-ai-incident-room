function AISummaryCard({
  summary,
  source
}) {

  if (!summary) return null;

  return (
    <div className="bg-blue-950 border border-blue-700 rounded-xl p-6 mb-6">

      <div className="flex items-center justify-between mb-4">

        <h2 className="text-2xl font-bold text-blue-300">
          AI Incident Summary
        </h2>

        <span className="text-sm bg-blue-700 px-3 py-1 rounded-full">
          {source}
        </span>

      </div>

      <p className="text-gray-200 leading-7 whitespace-pre-line">
        {summary}
      </p>

    </div>
  );
}

export default AISummaryCard;