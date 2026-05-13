import { useEffect, useState } from "react";
import api from "../../api/axios";

function CreateIncidentForm({ fetchIncidents }) {

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Medium",
    reporter_name: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

const [success, setSuccess] = useState("");
useEffect(() => {

  if (success) {

    const timer = setTimeout(() => {
      setSuccess("");
    }, 3000);

    return () => clearTimeout(timer);

  }

}, [success]);
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
setSuccess("");
    try {

      setLoading(true);

      await api.post("/incidents", formData);

      setFormData({
        title: "",
        description: "",
        priority: "Medium",
        reporter_name: "",
      });

      fetchIncidents();

setSuccess("Incident created successfully");

    } catch (error) {

      console.log(error);

      setError("Failed to create incident");

    } finally {

      setLoading(false);

    }
    setTimeout(() => {
  setSuccess("");
}, 3000);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-slate-800 border border-slate-700 rounded-xl p-6 mb-8"
    >

      <h2 className="text-2xl font-bold mb-5">
        Create Incident
      </h2>
       {
  error && (
    <div className="bg-red-500/20 border border-red-500 text-red-300 px-4 py-3 rounded-lg mb-4">
      {error}
    </div>
  )
}

{
  success && (
    <div className="bg-green-500/20 border border-green-500 text-green-300 px-4 py-3 rounded-lg mb-4">
      {success}
      
    </div>
  )
}
      <div className="grid md:grid-cols-2 gap-4">

        <input
          type="text"
          name="title"
          placeholder="Incident Title"
          value={formData.title}
          onChange={handleChange}
          className="bg-slate-900 border border-slate-700 p-3 rounded-lg"
          required
        />

        <input
          type="text"
          name="reporter_name"
          placeholder="Reporter Name"
          value={formData.reporter_name}
          onChange={handleChange}
          className="bg-slate-900 border border-slate-700 p-3 rounded-lg"
          required
        />

      </div>

      <textarea
        name="description"
        placeholder="Incident Description"
        value={formData.description}
        onChange={handleChange}
        className="w-full mt-4 bg-slate-900 border border-slate-700 p-3 rounded-lg"
        rows="4"
        required
      />

      <select
        name="priority"
        value={formData.priority}
        onChange={handleChange}
        className="w-full mt-4 bg-slate-900 border border-slate-700 p-3 rounded-lg"
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
        <option>Critical</option>
      </select>

      <button
        type="submit"
        disabled={loading}
        className="mt-5 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold"
      >
        {loading ? "Creating..." : "Create Incident"}
      </button>

    </form>
  );
}

export default CreateIncidentForm;