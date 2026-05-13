import api from "../../api/axios";

function StatusDropdown({
  incident,
  fetchIncident
}) {

  const handleStatusChange = async (e) => {

    try {

      await api.patch(
        `/incidents/${incident.id}/status`,
        {
          status: e.target.value
        }
      );

      fetchIncident();

    } catch (error) {

      console.log(error);

      alert("Failed to update status");

    }

  };

  return (
    <select
      value={incident.status}
      onChange={handleStatusChange}
      className="bg-slate-800 border border-slate-700 px-4 py-2 rounded-lg"
    >

      <option>Open</option>
      <option>Investigating</option>
      <option>Resolved</option>

    </select>
  );
}

export default StatusDropdown;