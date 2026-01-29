import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function TeacherDashboard() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-green-700">
        Teacher Dashboard 👨‍🏫
      </h1>

      <div className="grid md:grid-cols-3 gap-6 mt-6">
        <motion.div whileHover={{ scale: 1.05 }} className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold">➕ Create Assignment</h2>
          <p className="text-gray-600 mt-2">Add assignment with rubric.</p>
          <Link className="text-green-600 font-semibold mt-4 block" to="/teacher/create">
            Open →
          </Link>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }} className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold">📥 Submissions</h2>
          <p className="text-gray-600 mt-2">View student submissions.</p>
          <Link className="text-green-600 font-semibold mt-4 block" to="/teacher/submissions">
            Open →
          </Link>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }} className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold">📊 Reviews</h2>
          <p className="text-gray-600 mt-2">See peer reviews.</p>
          <Link className="text-green-600 font-semibold mt-4 block" to="/teacher/reviews">
            Open →
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
