import {
  useEffect,
  useState
} from "react";

import {
  useParams
} from "react-router-dom";

import api from "../api/axios";

import socket from "../socket/socket";

import Navbar from "../components/shared/Navbar";
import Loader from "../components/shared/Loader";

import UpdateFeed from "../components/incident/UpdateFeed";
import UpdateForm from "../components/incident/UpdateForm";
import StatusDropdown from "../components/incident/StatusDropdown";
import AISummaryCard from "../components/incident/AISummaryCard";
function IncidentDetails() {

  const { id } = useParams();

  const [incident, setIncident] = useState(null);

  const [updates, setUpdates] = useState([]);

  const [loading, setLoading] = useState(true);
   const [aiSummary, setAiSummary] = useState("");

const [summarySource, setSummarySource] = useState("");

const [summaryLoading, setSummaryLoading] = useState(false);
const [summaryError, setSummaryError] = useState("");
  /*
  ========================
  FETCH INCIDENT
  ========================
  */

  const fetchIncident = async () => {

    try {

      const response = await api.get(`/incidents/${id}`);

      setIncident(response.data);

    } catch (error) {

      console.log(error);

    }

  };
   
  /*
  ========================
  FETCH UPDATES
  ========================
  */

  const fetchUpdates = async () => {

    try {

      const response = await api.get(`/updates/${id}`);

      setUpdates(response.data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }

  };
  const generateSummary = async () => {

  try {
    setSummaryError("");
    setSummaryLoading(true);

    const response = await api.post(`/ai/${id}`);

    setAiSummary(response.data.summary);

    setSummarySource(response.data.source);

  } catch (error) {

    console.log(error);

    setSummaryError("Failed to generate AI summary");

  } finally {

    setSummaryLoading(false);

  }

};

  /*
  ========================
  INITIAL LOAD
  ========================
  */

  useEffect(() => {

    fetchIncident();

    fetchUpdates();

  }, []);

  /*
  ========================
  REALTIME SOCKET
  ========================
  */

  useEffect(() => {

    socket.on("newIncidentUpdate", (data) => {

      if (Number(data.incidentId) === Number(id)) {

        fetchUpdates();

        fetchIncident();

      }

    });

    return () => {
      socket.off("newIncidentUpdate");
    };

  }, []);

  if (loading || !incident) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-8">

        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 mb-8">

          <div className="flex items-center justify-between mb-4">

            <h1 className="text-3xl font-bold">
              {incident.title}
            </h1>

            <StatusDropdown
              incident={incident}
              fetchIncident={fetchIncident}
            />

          </div>

          <p className="text-gray-300 mb-4">
            {incident.description}
          </p>

          <div className="space-y-2 text-gray-400">

            <p>
              <span className="font-semibold">
                Priority:
              </span>{" "}
              {incident.priority}
            </p>

            <p>
              <span className="font-semibold">
                Reporter:
              </span>{" "}
              {incident.reporter_name}
            </p>

          </div>

        </div>
         <div className="mb-6">

  <button
    onClick={generateSummary}
    disabled={summaryLoading}
    className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg font-semibold mb-6"
  >
    {
      summaryLoading
        ? "Generating..."
        : "Generate AI Summary"
    }
  </button>
   {
  summaryError && (
    <div className="bg-red-500/20 border border-red-500 text-red-300 px-4 py-3 rounded-lg mb-4">
      {summaryError}
    </div>
  )
}
  <AISummaryCard
    summary={aiSummary}
    source={summarySource}
  />

</div>
        <UpdateFeed updates={updates} />

        <UpdateForm
          incidentId={id}
          fetchUpdates={fetchUpdates}
        />

      </div>

    </div>
  );
}

export default IncidentDetails;