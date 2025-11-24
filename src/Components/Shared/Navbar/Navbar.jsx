import { Link, useNavigate } from "react-router-dom";
import Button from "../Button/Button";
import useAuthContext from "../../../hooks/useAuthContext";
import { FaSignOutAlt, FaSignInAlt } from "react-icons/fa";

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuthContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link
            to="/"
            className="text-xl font-semibold text-gray-900 hover:text-gray-700 transition"
          >
            BlogSpace
          </Link>

          <nav className="flex items-center gap-6">
            <Link
              to="/posts"
              className="text-gray-700 hover:text-gray-900 text-sm transition"
            >
              Posts
            </Link>
            {isAuthenticated && (
              <>
                <Link
                  to="/my-posts"
                  className="text-gray-700 hover:text-gray-900 text-sm transition"
                >
                  My Posts
                </Link>
                <Link
                  to="/profile"
                  className="text-gray-700 hover:text-gray-900 text-sm transition"
                >
                  Profile
                </Link>
              </>
            )}
            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  onClick={handleLogout}
                  className="flex items-center gap-2"
                >
                  <FaSignOutAlt />
                  Logout
                </Button>
              </div>
            ) : (
              <Button
                to="/login"
                variant="primary"
                className="flex items-center gap-2"
              >
                <FaSignInAlt />
                Login
              </Button>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
