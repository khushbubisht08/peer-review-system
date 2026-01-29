import { useAuth } from "../context/AuthContext";
import StudentDashboard from "./student/StudentDashboard";
import TeacherDashboard from "./teacher/TeacherDashboard";

export default function Dashboard() {
  const { user } = useAuth();

  if (user.role === "teacher") return <TeacherDashboard />;
  return <StudentDashboard />;
}
