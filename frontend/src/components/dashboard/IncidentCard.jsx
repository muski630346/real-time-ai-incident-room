import { useNavigate } from "react-router-dom";
function IncidentCard({ incident }) {
  const navigate = useNavigate();
  const priorityColors = {
    Low: "bg-green-500",
    Medium: "bg-yellow-500",
    High: "bg-orange-500",
    Critical: "bg-red-500",
  };
const statusColors = {
  Open: "text-yellow-400",
  Investigating: "text-orange-400",
  Resolved: "text-green-400",
};
  return (
    <div
  onClick={() => navigate(`/incident/${incident.id}`)}
  className="bg-slate-800 border border-slate-700 rounded-xl p-5 shadow-lg cursor-pointer hover:border-blue-500 transition"
>

      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xl font-semibold text-white">
          {incident.title}
        </h2>

        <span
          className={`px-3 py-1 rounded-full text-sm text-white ${priorityColors[incident.priority]}`}
        >
          {incident.priority}
        </span>
      </div>

      <p className="text-gray-400 mb-4">
        {incident.description}
      </p>

      <div className="space-y-2 text-sm text-gray-300">

        <p>
          <span className="font-semibold">Status:</span>{" "}
          <span className={statusColors[incident.status]}>
  {incident.status}
</span>
        </p>

        <p>
          <span className="font-semibold">Reporter:</span>{" "}
          {incident.reporter_name}
        </p>

        <p>
          <span className="font-semibold">Latest Update:</span>{" "}
          {incident.latest_update || "No updates yet"}
        </p>
         <p>
  <span className="font-semibold">
    Created:
  </span>{" "}
  {new Date(incident.created_at).toLocaleString()}
</p>

<p>
  <span className="font-semibold">
    Updated:
  </span>{" "}
  {incident.updated_at
  ? new Date(incident.updated_at + "Z").toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
  : "N/A"}

</p>
      </div>

    </div>
  );
}

export default IncidentCard;