import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-md px-6 py-3 flex justify-between items-center">
      <Link to="/" className="font-bold text-xl text-indigo-600">
        PeerReview 🌟
      </Link>

      {user ? (
        <div className="flex gap-4 items-center">
          <span className="text-gray-600">
            {user.name} ({user.role})
          </span>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      ) : (
        <div className="flex gap-3">
          <Link to="/login" className="text-indigo-600 font-semibold">
            Login
          </Link>
          <Link to="/register" className="text-indigo-600 font-semibold">
            Register
          </Link>
        </div>
      )}
    </nav>
  );
}
