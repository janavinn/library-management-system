import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
  const [role, setRole] = useState("student");
  const [signupForm, setSignupForm] = useState({
    usn: "",
    username: "",
    email: "",
    password: "",
    confirmpassword: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setSignupForm({ ...signupForm, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (signupForm.password !== signupForm.confirmpassword) {
      setError("Passwords do not match!");
      return;
    }

    try {
      // Set proper endpoint
      const endpoint =
        role === "student"
          ? "/api/auth/signup"
          : "/api/admin/auth/signup";
      // Payload for backend
      const payload =
        role === "student"
          ? {
              usn: signupForm.usn,
              username: signupForm.username,
              email: signupForm.email,
              password: signupForm.password,
            }
          : {
              username: signupForm.username,
              email: signupForm.email,
              password: signupForm.password,
            };

      await axios.post(endpoint, payload);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed. Try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-200 flex items-center justify-center p-4 md:p-8 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      <div className="w-full max-w-5xl rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row bg-white/5 backdrop-filter backdrop-blur-lg border border-white/10 z-10">
        {/* Left Section (Logo/Branding) */}
        <div className="hidden md:flex flex-1 items-center justify-center p-12 bg-gray-900/60 relative">
          <div className="flex flex-col items-center text-center">
            <img
              src="/bmsce-logo.png"
              alt="College Logo"
              className="w-32 h-32 mb-6 drop-shadow-lg"
            />
            <h1 className="text-4xl font-extrabold text-white">
              BMS College of Engineering
            </h1>
            <p className="text-lg mt-4 text-gray-300 max-w-sm">
              Register for your official digital library account. Choose your role and fill in the details below.
            </p>
          </div>
        </div>

        {/* Right Section (Signup Form) */}
        <div className="flex-1 p-8 md:p-12 flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-white text-center mb-8">
            📝 Signup <br /> Create Your Account
          </h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Role Selection */}
            <div>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-5 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
              >
                <option value="student" className="bg-gray-800">Student</option>
                <option value="admin" className="bg-gray-800">Admin</option>
              </select>
            </div>
            {role === "student" && (
              <input
                type="text"
                name="usn"
                placeholder="USN"
                value={signupForm.usn}
                onChange={handleChange}
                className="w-full px-5 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
                required
              />
            )}
            <input
              type="text"
              name="username"
              placeholder="Full Name / Username"
              value={signupForm.username}
              onChange={handleChange}
              className="w-full px-5 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={signupForm.email}
              onChange={handleChange}
              className="w-full px-5 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={signupForm.password}
              onChange={handleChange}
              className="w-full px-5 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
              required
            />
            <input
              type="password"
              name="confirmpassword"
              placeholder="Confirm Password"
              value={signupForm.confirmpassword}
              onChange={handleChange}
              className="w-full px-5 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
              required
            />
            {error && (
              <p className="text-red-400 text-sm text-center font-medium">{error}</p>
            )}
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-bold text-lg shadow-lg hover:from-indigo-600 hover:to-purple-700 transition-all transform hover:scale-105"
            >
              Register
            </button>
          </form>
          <p className="text-sm mt-6 text-gray-400 text-center">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-indigo-400 font-semibold hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
      <style>{`
        @keyframes blob {
          0%, 100% {
            transform: translateY(-25%) translateX(-25%);
          }
          33% {
            transform: translateY(25%) translateX(25%);
          }
          66% {
            transform: translateY(-25%) translateX(25%);
          }
        }
        .animate-blob {
          animation: blob 7s linear infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}