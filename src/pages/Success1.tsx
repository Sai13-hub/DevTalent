import { useNavigate, useLocation } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import logo from "../assests/logo.png";

export default function Success1() {
  const navigate = useNavigate();
  const location = useLocation();

  // Get email passed from Register page
  const email = location.state?.email || "your email";

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex flex-col">
      {/* Top Logo */}
      <div className="p-6">
        <img src={logo} alt="DevTalent" className="h-12" />
      </div>

      {/* Center Content */}
      <div className="flex flex-1 items-center justify-center px-4">
        <div className="w-full max-w-sm bg-white rounded-2xl shadow-2xl p-8 text-center">
          {/* Green Icon */}
          <div className="flex justify-center mb-4">
            <div className="bg-green-500 rounded-full p-3">
              <CheckCircle size={32} className="text-white" />
            </div>
          </div>

          {/* Title */}
          <h2 className="text-lg font-semibold text-gray-800">
            Registration Successful!
          </h2>

          {/* Subtitle */}
          <p className="text-sm text-gray-600 mt-2">
            A temporary password has been sent to:
          </p>

          {/* Email */}
          <p className="text-purple-600 font-medium mt-1">{email}</p>

          <p className="text-xs text-gray-500 mt-4">
            Please check your inbox and use the temporary password to log in.
          </p>

          {/* Continue Button */}
          <button
            onClick={() => navigate("/individual")}
            className="w-full mt-6 bg-gradient-to-r from-[#7B2CBF] to-[#3C096C] text-white py-2.5 rounded-lg hover:opacity-90 transition"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
