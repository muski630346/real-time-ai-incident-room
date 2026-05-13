function UpdateFeed({ updates }) {
if (!updates.length) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-8 text-center text-gray-400">
      No updates available yet.
    </div>
  );
}
  return (
    <div className="space-y-4">

      {
        updates.map((update) => (

          <div
            key={update.id}
            className="bg-slate-800 border border-slate-700 rounded-xl p-4"
          >

            <div className="flex justify-between mb-2">

              <h3 className="font-semibold text-blue-400">
                {update.author_name}
              </h3>

              <span className="text-sm text-gray-400">
                {new Date(update.created_at + "Z").toLocaleString("en-IN", {
  timeZone: "Asia/Kolkata",
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
})}
              </span>

            </div>

            <p className="text-gray-200">
              {update.message}
            </p>

          </div>

        ))
      }

    </div>
  );
}

export default UpdateFeed;