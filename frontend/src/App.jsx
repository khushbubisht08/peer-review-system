import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleRoute from "./components/RoleRoute";

// Student pages
import StudentDashboard from "./pages/student/StudentDashboard";
import Assignments from "./pages/student/Assignments";
import MyReviews from "./pages/student/MyReviews";
import MySubmissions from "./pages/student/MySubmissions";

// Teacher pages
import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import CreateAssignment from "./pages/teacher/CreateAssignment";
import Submissions from "./pages/teacher/Submissions";
import Reviews from "./pages/teacher/Reviews";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Student */}
        <Route
          path="/student"
          element={
            <RoleRoute role="student">
              <StudentDashboard />
            </RoleRoute>
          }
        />
        <Route
          path="/student/assignments"
          element={
            <RoleRoute role="student">
              <Assignments />
            </RoleRoute>
          }
        />
        <Route
          path="/student/reviews"
          element={
            <RoleRoute role="student">
              <MyReviews />
            </RoleRoute>
          }
        />
        <Route
          path="/student/submissions"
          element={
            <RoleRoute role="student">
              <MySubmissions />
            </RoleRoute>
          }
        />

        {/* Teacher */}
        <Route
          path="/teacher"
          element={
            <RoleRoute role="teacher">
              <TeacherDashboard />
            </RoleRoute>
          }
        />
        <Route
          path="/teacher/create"
          element={
            <RoleRoute role="teacher">
              <CreateAssignment />
            </RoleRoute>
          }
        />
        <Route
          path="/teacher/submissions"
          element={
            <RoleRoute role="teacher">
              <Submissions />
            </RoleRoute>
          }
        />
        <Route
          path="/teacher/reviews"
          element={
            <RoleRoute role="teacher">
              <Reviews />
            </RoleRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
