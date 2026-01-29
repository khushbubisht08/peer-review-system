import { useEffect, useState } from "react";
import api from "../../api/axios";
import { motion } from "framer-motion";

export default function Assignments() {
  const [assignments, setAssignments] = useState([]);
  const [msg, setMsg] = useState("");
  const [uploadingId, setUploadingId] = useState(null);

  const fetchAssignments = async () => {
    try {
      const res = await api.get("/assignments");
      setAssignments(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchAssignments();
  }, []);

  const handleUpload = async (assignmentId, file, notes) => {
    try {
      setMsg("");
      setUploadingId(assignmentId);

      const formData = new FormData();
      formData.append("file", file);
      formData.append("notes", notes || "");

      await api.post(`/submissions/${assignmentId}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setMsg("✅ Submission uploaded successfully!");
    } catch (err) {
      setMsg(err.response?.data?.message || "Upload failed");
    } finally {
      setUploadingId(null);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-indigo-700">📚 Assignments</h1>
      {msg && <p className="mt-4 text-green-600 font-semibold">{msg}</p>}

      <div className="grid md:grid-cols-2 gap-6 mt-6">
        {assignments.map((a) => (
          <motion.div
            key={a._id}
            whileHover={{ scale: 1.02 }}
            className="bg-white p-6 rounded-xl shadow"
          >
            <h2 className="text-xl font-bold text-gray-800">{a.title}</h2>
            <p className="text-gray-600 mt-2">{a.description}</p>
            <p className="text-sm mt-2 text-red-500">
              Due: {new Date(a.dueDate).toDateString()}
            </p>

            <div className="mt-4">
              <h3 className="font-semibold text-indigo-600">Rubric:</h3>
              <ul className="text-sm text-gray-700 list-disc ml-5">
                {a.rubric.map((r, i) => (
                  <li key={i}>
                    {r.criteria} (Max: {r.maxScore})
                  </li>
                ))}
              </ul>
            </div>

            {/* Upload form */}
            <UploadBox
              assignmentId={a._id}
              uploading={uploadingId === a._id}
              onUpload={handleUpload}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function UploadBox({ assignmentId, onUpload, uploading }) {
  const [file, setFile] = useState(null);
  const [notes, setNotes] = useState("");

  return (
    <div className="mt-6 border-t pt-4">
      <p className="font-semibold text-gray-700">📤 Upload Submission</p>

      <input
        type="file"
        className="mt-2"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <textarea
        className="w-full border mt-3 p-2 rounded-lg"
        placeholder="Notes (optional)"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />

      <button
        disabled={!file || uploading}
        onClick={() => onUpload(assignmentId, file, notes)}
        className="mt-3 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition disabled:opacity-50"
      >
        {uploading ? "Uploading..." : "Submit"}
      </button>
    </div>
  );
}
