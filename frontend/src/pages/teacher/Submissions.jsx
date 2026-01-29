import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function Submissions() {
  const [assignments, setAssignments] = useState([]);
  const [selected, setSelected] = useState("");
  const [submissions, setSubmissions] = useState([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const fetchAssignments = async () => {
      const res = await api.get("/assignments");
      setAssignments(res.data);
    };
    fetchAssignments();
  }, []);

  const fetchSubmissions = async (assignmentId) => {
    const res = await api.get(`/submissions/assignment/${assignmentId}`);
    setSubmissions(res.data);
  };

  const assignReviews = async () => {
    try {
      await api.post(`/reviews/assign/${selected}`);
      setMsg("✅ Peer reviews assigned!");
    } catch (err) {
      setMsg(err.response?.data?.message || "Error assigning reviews");
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-green-700">📥 Submissions</h1>

      {msg && <p className="mt-4 text-indigo-600 font-semibold">{msg}</p>}

      <select
        className="border p-3 rounded-lg mt-6"
        value={selected}
        onChange={(e) => {
          setSelected(e.target.value);
          fetchSubmissions(e.target.value);
        }}
      >
        <option value="">Select Assignment</option>
        {assignments.map((a) => (
          <option key={a._id} value={a._id}>
            {a.title}
          </option>
        ))}
      </select>

      {selected && (
        <button
          onClick={assignReviews}
          className="ml-4 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
        >
          Assign Peer Reviews
        </button>
      )}

      <div className="mt-6 space-y-4">
        {submissions.map((s) => (
          <div key={s._id} className="bg-white p-5 rounded-xl shadow">
            <h2 className="font-bold">{s.studentId?.name}</h2>
            <p className="text-sm text-gray-600">{s.studentId?.email}</p>

            <a
              href={`http://localhost:5000${s.fileUrl}`}
              target="_blank"
              rel="noreferrer"
              className="text-green-600 font-semibold mt-3 inline-block"
            >
              View File →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
