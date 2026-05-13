import { useEffect, useState } from "react";

import api from "../api/axios";

import Navbar from "../components/shared/Navbar";
import Loader from "../components/shared/Loader";

import EmptyState from "../components/dashboard/EmptyState";
import IncidentCard from "../components/dashboard/IncidentCard";

import CreateIncidentForm from "../components/forms/CreateIncidentForm";

function Dashboard() {

  const [incidents, setIncidents] = useState([]);

  const [loading, setLoading] = useState(true);

  /*
  ========================
  FETCH INCIDENTS
  ========================
  */

  const fetchIncidents = async () => {

    try {

      setLoading(true);

      const response = await api.get("/incidents");

      setIncidents(response.data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }

  };

  useEffect(() => {
    fetchIncidents();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-8">

        <CreateIncidentForm
          fetchIncidents={fetchIncidents}
        />

        {
          loading ? (
            <Loader />
          ) : incidents.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

              {
                incidents.map((incident) => (
                  <IncidentCard
                    key={incident.id}
                    incident={incident}
                  />
                ))
              }

            </div>
          )
        }

      </div>

    </div>
  );
}

export default Dashboard;