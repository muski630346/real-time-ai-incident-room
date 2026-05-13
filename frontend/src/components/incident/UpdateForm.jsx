import { useState } from "react";

import api from "../../api/axios";

function UpdateForm({
  incidentId,
  fetchUpdates
}) {

  const [message, setMessage] = useState("");

  const [authorName, setAuthorName] = useState("");
   const [error, setError] = useState("");

const [success, setSuccess] = useState("");

const [loading, setLoading] = useState(false);
  const handleSubmit = async (e) => {

    e.preventDefault();
    setError("");
setSuccess("");
    try {
        setLoading(true);
      await api.post(
        `/updates/${incidentId}`,
        {
          message,
          author_name: authorName
        }
      );

      setMessage("");

      fetchUpdates();

setSuccess("Update added successfully");

    } catch (error) {

      console.log(error);

      setError("Failed to add update");

    }
   finally {

  setLoading(false);

}
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-slate-800 border border-slate-700 rounded-xl p-5 mt-6"
    >

      <h2 className="text-xl font-bold mb-4">
        Add Update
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
      <input
        type="text"
        placeholder="Your Name"
        value={authorName}
        onChange={(e) => setAuthorName(e.target.value)}
        className="w-full bg-slate-900 border border-slate-700 p-3 rounded-lg mb-4"
        required
      />

      <textarea
        placeholder="Type update..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows="4"
        className="w-full bg-slate-900 border border-slate-700 p-3 rounded-lg"
        required
      />

      <button
        type="submit"
        className="mt-4 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold"
      >
        {
  loading
    ? "Sending..."
    : "Send Update"
}
      </button>

    </form>
  );
}

export default UpdateForm;