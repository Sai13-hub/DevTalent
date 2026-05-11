import { useState, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assests/logo.png";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [emailError, setEmailError] = useState("");

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email) {
      setError("Email is required");
      return;
    }

    setError("");
    console.log("Reset link sent to:", email);

    setMessage("Reset link has been sent to your email.");

    setTimeout(() => {
      navigate("/individual");
    }, 2000);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-100 to-gray-200 flex flex-col">
      {/* Top Logo Section */}
      <div className="w-full px-6 sm:px-10 py-6">
        <img
          src={logo}
          alt="DevTalent"
          className="h-14 sm:h-16 md:h-20 lg:h-24"
        />
      </div>

      {/* Center Content */}
      <div className="flex flex-1 items-center justify-center px-4 sm:px-6">
        <div className="w-full max-w-sm sm:max-w-md md:max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#7B2CBF] to-[#3C096C] px-6 sm:px-8 py-6 sm:py-8 text-white">
            <h2 className="text-lg sm:text-xl md:text-2xl font-semibold">
              Reset Password
            </h2>
            <p className="text-xs sm:text-sm md:text-base opacity-90 mt-1">
              Enter your email to receive reset instructions
            </p>
          </div>

          {/* Form */}
          <div className="px-6 sm:px-8 py-6 sm:py-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Field */}
              <div>
                <label className="text-sm sm:text-base font-medium text-gray-700">
                  Email Address <span className="text-red-500">*</span>
                </label>

                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    const value = e.target.value;

                    // Prevent spaces
                    if (!value.includes(" ")) {
                      setEmail(value);

                      const emailRegex =
                        /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

                      if (!value) {
                        setEmailError("Email is required.");
                      } else if (!emailRegex.test(value)) {
                        setEmailError("Please enter a valid email address.");
                      } else {
                        setEmailError("");
                      }
                    }
                  }}
                  onBlur={() => {
                    if (!email) {
                      setEmailError("Email is required.");
                    }
                  }}
                  placeholder="your.email@example.com"
                  className={`w-full mt-2 px-4 py-2.5 sm:py-3 border rounded-xl focus:ring-2 focus:ring-purple-500 outline-none text-sm sm:text-base ${
                    emailError ? "border-red-500" : "border-gray-300"
                  }`}
                />

                {emailError && (
                  <p className="text-red-500 text-xs mt-1">{emailError}</p>
                )}
              </div>

              {error && <p className="text-red-500 text-sm">{error}</p>}

              {message && <p className="text-green-600 text-sm">{message}</p>}

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#7B2CBF] to-[#3C096C] text-white py-2.5 sm:py-3 rounded-xl text-sm sm:text-base font-medium hover:opacity-90 transition"
              >
                Send Reset Link
              </button>

              {/* Back to Login */}
              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => navigate("/individual")}
                  className="text-gray-600 hover:text-purple-600 transition text-sm sm:text-base"
                >
                  Back to Login
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
