import { useEffect, useState } from "react";
import api from "../../api/axios";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";


export default function MyReviews() {
  const [reviews, setReviews] = useState([]);
  const [msg, setMsg] = useState("");

  const fetchReviews = async () => {
    const res = await api.get("/reviews/my");
    setReviews(res.data);
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const submitReview = async (reviewId, scores, comment) => {
    try {
      await api.put(`/reviews/${reviewId}`, { scores, comment });
      setMsg("✅ Review submitted successfully!");
      fetchReviews();
    } catch (err) {
      setMsg(err.response?.data?.message || "Error submitting review");
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-indigo-700">📝 My Peer Reviews</h1>
      {msg && <p className="mt-4 text-green-600 font-semibold">{msg}</p>}

      <div className="mt-6 space-y-6">
        {reviews.map((r) => (
          <motion.div
            key={r._id}
            whileHover={{ scale: 1.01 }}
            className="bg-white p-6 rounded-xl shadow"
          >
            <h2 className="text-xl font-bold">{r.assignmentId?.title}</h2>
        <p className="text-sm text-gray-500 mt-1">
        Reviewing: Anonymous Student 🎭
        </p>


            <a
              href={`http://localhost:5000${r.submissionId?.fileUrl}`}
              target="_blank"
              rel="noreferrer"
              className="text-indigo-600 font-semibold mt-2 inline-block"
            >
              View Submission File →
            </a>

            <ReviewForm review={r} onSubmit={submitReview} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function ReviewForm({ review, onSubmit }) {
  const rubric = review.assignmentId?.rubric || [];
  const [scores, setScores] = useState(
    rubric.map((r) => ({ criteria: r.criteria, score: 0 }))
  );
  const [comment, setComment] = useState("");

  const handleScoreChange = (index, value) => {
    const updated = [...scores];
    updated[index].score = value;
    setScores(updated);
  };

  return (
    <div className="mt-5 border-t pt-4">
      <h3 className="font-semibold text-indigo-700">Rubric Scoring:</h3>

      {rubric.map((r, i) => (
        <div key={i} className="mt-3 flex items-center justify-between">
          <p className="text-gray-700">
            {r.criteria} (Max {r.maxScore})
          </p>
          <input
            type="number"
            min={0}
            max={r.maxScore}
            className="border p-2 rounded-lg w-24"
            onChange={(e) => handleScoreChange(i, e.target.value)}
          />
        </div>
      ))}

      <textarea
        className="w-full border mt-4 p-3 rounded-lg"
        placeholder="Write feedback comment..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />

      <button
        onClick={() => onSubmit(review._id, scores, comment)}
        className="mt-4 bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 transition"
      >
        Submit Review
      </button>
    </div>
  );
}
