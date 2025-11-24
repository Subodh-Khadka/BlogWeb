import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Button from "../Components/Shared/Button/Button";
import useAuthContext from "../hooks/useAuthContext";
import useNotification from "../hooks/useNotification";
import { FaUserPlus } from "react-icons/fa";

export default function Register() {
  const navigate = useNavigate();
  const { register, isLoading: loading } = useAuthContext();
  const { showSuccess, showError } = useNotification();
  
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      showError("Passwords do not match. Please try again.");
      return;
    }

    if (formData.password.length < 6) {
      showError("Password must be at least 6 characters long.");
      return;
    }

    try {
      // Prepare data for backend (matching backend RegisterVm)
      // Backend will default to "Blogger" if Role is empty/null
      const registerData = {
        FullName: formData.fullName,
        Email: formData.email,
        Password: formData.password,
        ConfirmPassword: formData.confirmPassword,  // FIXED
        ...(formData.role && { Role: formData.role }),
      };
      

      await register(registerData);
      showSuccess("Registration successful! Please login to continue.");
      navigate("/login");
    } catch (err) {
      const errorMessage = err.message || "Registration failed. Please try again.";
      showError(errorMessage);
    }
  };

  return (
    <div className="w-full bg-gradient-to-br from-slate-50 to-blue-50/30 min-h-screen flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h1>
            <p className="text-gray-600">Join BlogSpace and start sharing your thoughts</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
                placeholder="Enter your full name"
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
                placeholder="Enter your email"
                disabled={loading}
              />
            </div>

            {/* <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Role <span className="text-gray-400 font-normal">(Optional)</span>
              </label>
              <select
                name="role"
                value={formData.role}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                disabled={loading}
              >
                <option value="">Select a role (defaults to Blogger)</option>
                <option value="Blogger">Blogger</option>
                <option value="Admin">Admin</option>
              </select>
              <p className="text-xs text-gray-500 mt-1">
                If no role is selected, "Blogger" will be assigned by default.
              </p>
            </div> */}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
                placeholder="Enter your password (min. 6 characters)"
                minLength={6}
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
                placeholder="Confirm your password"
                disabled={loading}
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full py-3 flex items-center justify-center gap-2"
              disabled={loading}
            >
              <FaUserPlus />
              {loading ? "Creating Account..." : "Create Account"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

