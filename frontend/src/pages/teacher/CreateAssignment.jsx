import { useState } from "react";
import api from "../../api/axios";

export default function CreateAssignment() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [rubric, setRubric] = useState([{ criteria: "", maxScore: 5 }]);
  const [msg, setMsg] = useState("");

  const addRubricRow = () => {
    setRubric([...rubric, { criteria: "", maxScore: 5 }]);
  };

  const updateRubric = (i, field, value) => {
    const updated = [...rubric];
    updated[i][field] = value;
    setRubric(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      await api.post("/assignments", { title, description, dueDate, rubric });
      setMsg("✅ Assignment created successfully!");
      setTitle("");
      setDescription("");
      setDueDate("");
      setRubric([{ criteria: "", maxScore: 5 }]);
    } catch (err) {
      setMsg(err.response?.data?.message || "Error creating assignment");
    }
  };

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold text-green-700">➕ Create Assignment</h1>
      {msg && <p className="mt-4 text-indigo-600 font-semibold">{msg}</p>}

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow mt-6 space-y-4 max-w-2xl"
      >
        <input
          className="w-full border p-3 rounded-lg"
          placeholder="Assignment Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="w-full border p-3 rounded-lg"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="date"
          className="w-full border p-3 rounded-lg"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <div>
          <h2 className="font-bold text-green-700">Rubric</h2>
          {rubric.map((r, i) => (
            <div key={i} className="flex gap-3 mt-3">
              <input
                className="border p-2 rounded-lg flex-1"
                placeholder="Criteria"
                value={r.criteria}
                onChange={(e) => updateRubric(i, "criteria", e.target.value)}
              />
              <input
                type="number"
                className="border p-2 rounded-lg w-28"
                value={r.maxScore}
                onChange={(e) => updateRubric(i, "maxScore", e.target.value)}
              />
            </div>
          ))}

          <button
            type="button"
            onClick={addRubricRow}
            className="mt-4 bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300 transition"
          >
            + Add Criteria
          </button>
        </div>

        <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition">
          Create Assignment
        </button>
      </form>
    </div>
  );
}
