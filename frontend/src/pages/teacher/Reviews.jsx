import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function Reviews() {
  const [assignments, setAssignments] = useState([]);
  const [selected, setSelected] = useState("");
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const fetchAssignments = async () => {
      const res = await api.get("/assignments");
      setAssignments(res.data);
    };
    fetchAssignments();
  }, []);

  const fetchReviews = async (assignmentId) => {
    const res = await api.get(`/reviews/assignment/${assignmentId}`);
    setReviews(res.data);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-green-700">📊 Reviews</h1>

      <select
        className="border p-3 rounded-lg mt-6"
        value={selected}
        onChange={(e) => {
          setSelected(e.target.value);
          fetchReviews(e.target.value);
        }}
      >
        <option value="">Select Assignment</option>
        {assignments.map((a) => (
          <option key={a._id} value={a._id}>
            {a.title}
          </option>
        ))}
      </select>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full bg-white shadow rounded-xl overflow-hidden">
          <thead className="bg-green-600 text-white">
            <tr>
              <th className="p-3">Reviewer</th>
              <th className="p-3">Reviewee</th>
              <th className="p-3">Score</th>
              <th className="p-3">Comment</th>
            </tr>
          </thead>
          <tbody>
            {reviews.map((r) => (
              <tr key={r._id} className="border-b">
                <td className="p-3">{r.reviewerId?.name}</td>
                <td className="p-3">{r.revieweeId?.name}</td>
                <td className="p-3 font-bold">{r.finalScore}</td>
                <td className="p-3">{r.comment}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
