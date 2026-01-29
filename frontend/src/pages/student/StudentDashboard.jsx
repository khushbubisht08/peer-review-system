import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function StudentDashboard() {
  return (
    
    <div className="p-6">
      <h1 className="text-3xl font-bold text-indigo-700">
        Student Dashboard 🎓
      </h1>

      <div className="grid md:grid-cols-3 gap-6 mt-6">
        <motion.div whileHover={{ scale: 1.05 }} className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold">📚 Assignments</h2>
          <p className="text-gray-600 mt-2">View and submit assignments.</p>
          <Link className="text-indigo-600 font-semibold mt-4 block" to="/student/assignments">
            Open →
          </Link>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }} className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold">📝 My Reviews</h2>
          <p className="text-gray-600 mt-2">Review peer submissions.</p>
          <Link className="text-indigo-600 font-semibold mt-4 block" to="/student/reviews">
            Open →
          </Link>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }} className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold">📤 My Submissions</h2>
          <p className="text-gray-600 mt-2">Check your submitted work.</p>
          <Link className="text-indigo-600 font-semibold mt-4 block" to="/student/submissions">
            Open →
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
