import { useNavigate } from "react-router";

export default function Signupmain() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-blue-50 flex items-center justify-center">
      <div className="w-full max-w-md mx-auto bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-10 border border-white/60">
        <h2 className="text-3xl font-extrabold text-pink-600 mb-4 text-center">Sign Up</h2>
        <p className="text-gray-500 mb-8 text-center">Choose your account type</p>
        <div className="grid gap-6 mb-8">
          <button
            onClick={() => navigate("/signup/user")}
            className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-200 hover:border-pink-300 w-full"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-2">User Sign Up</h3>
            <p className="text-sm text-gray-500">For expecting parents</p>
          </button>
          <button
            onClick={() => navigate("/signup/hospital")}
            className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-200 hover:border-blue-300 w-full"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Hospital Sign Up</h3>
            <p className="text-sm text-gray-500">For medical professionals</p>
          </button>
        </div>
        <div className="text-sm text-gray-500 text-center">
          Already have an account?{" "}
          <a href="/login" className="text-pink-500 hover:text-pink-700 font-medium">
            Log in
          </a>
        </div>
      </div>
    </div>
  );
}
