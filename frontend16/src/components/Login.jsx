import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [showForgot, setShowForgot] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [hospitalId, setHospitalId] = useState("");
  const [adminId, setAdminId] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [forgotEmail, setForgotEmail] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // Handler for login role selection
  const handleRoleSelection = (role) => {
    setSelectedRole(role);
    setError("");
    setSuccessMsg("");
    setEmail("");
    setPassword("");
    setHospitalId("");
    setAdminId("");
    setAdminPassword("");
  };

  // Handler for login form submit
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      if (selectedRole === "admin") {
        // Admin login
        const response = await fetch('http://localhost:5000/api/admin/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            userid: adminId,
            password: adminPassword,
          }),
        });
        const data = await response.json();
        if (response.ok) {
          // Store admin data in localStorage
          localStorage.setItem('admin', JSON.stringify({
            id: data.admin.id,
            userid: data.admin.userid
          }));
          navigate('/admin/dashboard');
        } else {
          setError(data.error || 'Admin login failed');
        }
      } else {
        // User login (default)
        const response = await fetch('http://localhost:5000/api/auth/signin', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email,
            password,
          }),
        });
        const data = await response.json();
        if (response.ok) {
          // Store user data in localStorage
          localStorage.setItem('user', JSON.stringify({
            id: data.user.id,
            email: data.user.email,
            username: data.user.username
          }));
          navigate('/dashboard');
        } else {
          setError(data.message || 'Login failed');
      }
      }
    } catch (error) {
      setError('Error connecting to server');
      console.error('Login error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Handler for password reset form submit
  const handleReset = (e) => {
    e.preventDefault();
    if (!forgotEmail || !newPass || !confirmPass) {
      setError("Please fill in all fields.");
      setSuccessMsg("");
      return;
    }
    if (newPass.length < 6) {
      setError("Password should be at least 6 characters.");
      setSuccessMsg("");
      return;
    }
    if (newPass !== confirmPass) {
      setError("Passwords do not match.");
      setSuccessMsg("");
      return;
    }
    setError("");
    setSuccessMsg("Password has been reset successfully!");
    setForgotEmail("");
    setNewPass("");
    setConfirmPass("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-blue-50 flex items-center justify-center relative">
      {/* Decorative Blobs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-pink-100 rounded-full opacity-30 blur-3xl pointer-events-none z-0"></div>
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-blue-100 rounded-full opacity-20 blur-2xl pointer-events-none z-0"></div>
      <div className="relative z-10 w-full max-w-md mx-auto bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-8 md:p-10 border border-white/60">

        {/* Role selection */}
        {!selectedRole && !showForgot && (
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-pink-600 mb-4">Welcome to Pregnancy Tracker</h2>
            <p className="text-gray-500 mb-8">Select your login type</p>
            <div className="grid gap-4 mb-8">
              <button
                onClick={() => handleRoleSelection("user")}
                className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-200 hover:border-pink-300"
              >
                <h3 className="text-lg font-semibold text-gray-800 mb-2">User Login</h3>
                <p className="text-sm text-gray-500">For expecting parents</p>
              </button>
              <button
                onClick={() => handleRoleSelection("hospital")}
                className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-200 hover:border-blue-300"
              >
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Hospital Login</h3>
                <p className="text-sm text-gray-500">For medical professionals</p>
              </button>
              <button
                onClick={() => handleRoleSelection("admin")}
                className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-200 hover:border-green-300"
              >
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Admin Login</h3>
                <p className="text-sm text-gray-500">For system administrators</p>
              </button>
            </div>
            <div className="text-sm text-gray-500">
              Don't have an account?{" "}
              <Link to="/signup" className="text-pink-500 hover:text-pink-700 font-medium">
                Sign up here
              </Link>
            </div>
          </div>
        )}

        {/* Login form for selected role */}
        {selectedRole && !showForgot && (
          <>
            <div className="flex items-center justify-between mb-8">
              <button
                onClick={() => setSelectedRole(null)}
                className="text-gray-500 hover:text-pink-600 transition-colors"
              >
                &larr; Back
              </button>
              <span className="text-sm bg-pink-100 text-pink-600 px-3 py-1 rounded-full capitalize">
                {selectedRole} Login
              </span>
            </div>
            <form onSubmit={handleLogin} className="space-y-6">
              {error && (
                <div className="bg-red-100 text-red-700 px-4 py-2 rounded text-sm text-center">
                  {error}
                </div>
              )}
              {/* Hospital Login */}
              {selectedRole === "hospital" && (
                <div>
                  <label className="block text-gray-700 font-medium mb-1" htmlFor="hospital-id">
                    Hospital ID
                  </label>
                  <input
                    id="hospital-id"
                    type="text"
                    value={hospitalId}
                    onChange={(e) => setHospitalId(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-300 bg-white/90"
                    placeholder="Enter hospital ID"
                  />
                </div>
              )}
              {/* Admin Login */}
              {selectedRole === "admin" ? (
                <>
                  <div>
                    <label className="block text-gray-700 font-medium mb-1" htmlFor="admin-id">
                      Admin ID
                    </label>
                    
                    <input
                      id="admin-id"
                      type="text"
                      value={adminId}
                      onChange={(e) => setAdminId(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-300 bg-white/90"
                      placeholder="Enter Admin ID"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-1" htmlFor="admin-password">
                      Password
                    </label>
                    <input
                      id="admin-password"
                      type="password"
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-300 bg-white/90"
                      placeholder="Admin password"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-gray-700 font-medium mb-1" htmlFor="email">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-300 bg-white/90 text-gray-900"
                      placeholder="you@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-1" htmlFor="password">
                      Password
                    </label>
                    <input
                      id="password"
                      type="password"
                      autoComplete="current-password"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-300 bg-white/90 text-gray-900"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <button
                      type="button"
                      onClick={() => {
                        setShowForgot(true);
                        setError("");
                      }}
                      className="text-pink-500 hover:text-pink-700 font-medium transition focus:outline-none"
                    >
                      Forgot password?
                    </button>
                    <Link to="/signup" className="text-pink-500 hover:text-pink-700 font-medium transition">
                      Create account
                    </Link>
                  </div>
                </>
              )}
              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-pink-500 to-pink-400 text-white font-bold rounded-full shadow-md hover:scale-105 hover:bg-pink-600 transition-transform duration-200"
              >
                Log In
              </button>
            </form>
          </>
        )}

        {/* Password reset form */}
        {showForgot && (
          <>
            <h2 className="text-2xl font-extrabold text-center text-pink-600 mb-2">Reset Password</h2>
            <p className="text-center text-gray-500 mb-8">Set a new password for your account.</p>
            <form onSubmit={handleReset} className="space-y-6">
              {error && (
                <div className="bg-red-100 text-red-700 px-4 py-2 rounded text-sm text-center">
                  {error}
                </div>
              )}
              {successMsg && (
                <div className="bg-green-100 text-green-700 px-4 py-2 rounded text-sm text-center">
                  {successMsg}
                </div>
              )}
              <div>
                <label className="block text-gray-700 font-medium mb-1" htmlFor="forgot-email">
                  Email
                </label>
                <input
                  id="forgot-email"
                  type="email"
                  autoComplete="email"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-300 bg-white/90 text-gray-900"
                  placeholder="you@email.com"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1" htmlFor="new-password">
                  New Password
                </label>
                <input
                  id="new-password"
                  type="password"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-300 bg-white/90 text-gray-900"
                  placeholder="Enter new password"
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1" htmlFor="confirm-password">
                  Confirm New Password
                </label>
                <input
                  id="confirm-password"
                  type="password"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-300 bg-white/90 text-gray-900"
                  placeholder="Re-enter new password"
                  value={confirmPass}
                  onChange={(e) => setConfirmPass(e.target.value)}
                />
              </div>
              <div className="flex justify-between items-center text-sm">
                <button
                  type="button"
                  onClick={() => {
                    setShowForgot(false);
                    setError("");
                    setSuccessMsg("");
                  }}
                  className="text-gray-500 hover:text-pink-600 font-medium transition focus:outline-none"
                >
                  Back to login
                </button>
                <Link to="/signup" className="text-pink-500 hover:text-pink-700 font-medium transition">
                  Create account
                </Link>
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-pink-500 to-pink-400 text-white font-bold rounded-full shadow-md hover:scale-105 hover:bg-pink-600 transition-transform duration-200"
              >
                Reset Password
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
