"use client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";
import AUTH from "../services/auth";
import { ApiResponse, AuthResponse, LoginPayload } from "../services/auth";
import { setCookie, setCookieJSON } from "../lib/cookies";
import { isValidEmail, getEmailError } from "../lib/validation";
export default function Login() {
  const router = useRouter();
  const [form, setForm] = useState<LoginPayload>({
    email: "",
    password: "",
  });
  const [emailError, setEmailError] = useState<string | null>(null);
  type ApiError = {
    success: boolean;
    message: string;
  };
  const mutation = useMutation<
    ApiResponse<AuthResponse>,
    ApiError,
    LoginPayload
  >({
    mutationFn: AUTH.login,
    onSuccess: (response) => {
      console.log("Login Response:", response);
      
      // API returns { user, token } - handle both token and accessToken for compatibility
      const authData = response.data;
      const token = authData.token || authData.accessToken || "";
      const refreshToken = authData.refreshToken || "";
      const user = authData.user;

      if (!token) {
        console.error("No token found in response:", response);
        alert("Login failed: No token received");
        return;
      }

      // Store token in cookie (for middleware/proxy authentication check)
      setCookie("token", token, { maxAge: 86400 }); // 24 hours

      // Store token in localStorage (for axios interceptor and API requests)
      localStorage.setItem("token", token);

      // Store the entire login response data in cookie
      // This includes: user, token (or accessToken)
      setCookieJSON("authData", authData, { maxAge: 86400 }); // 24 hours

      // Store login credentials (email only, never store password!)
      setCookieJSON("loginCreds", { email: form.email }, { maxAge: 86400 });

      // Also keep in localStorage for backward compatibility
      if (refreshToken) {
        localStorage.setItem("refreshToken", refreshToken);
      }
      localStorage.setItem("user", JSON.stringify(user));

      alert("Logged in successfully!");

      router.push("/dashboard");
    },
    onError: (error) => {
      console.log("Login error", error);
      const message = error?.message || "Login failed";

      alert(message);
    },
  });

  // type LoginResponse = {
  //   success: boolean;
  //   token?: string;
  // };

  // const mutation = useMutation<LoginResponse, ApiError, LoginPayload>({
  //   mutationFn: async (payload: LoginPayload) => {
  //     const res = await fetch("/api/login", {
  //       method: "POST",
  //       body: JSON.stringify(payload),
  //     });

  //     return res.json();
  //   },
  //   onSuccess: () => {
  //     router.push("/dashboard");
  //   },
  // });

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const email = e.target.value;
    setForm({ ...form, email });
    
    // Validate email on change
    if (email.length > 0) {
      const error = getEmailError(email);
      setEmailError(error);
    } else {
      setEmailError(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate email before submission
    const emailValidationError = getEmailError(form.email);
    if (emailValidationError) {
      setEmailError(emailValidationError);
      return;
    }
    
    // Clear any previous errors
    setEmailError(null);
    
    mutation.mutate(form);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 backdrop-blur-lg">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full mb-4">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
            <p className="text-gray-600">Sign in to your account to continue</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg
                    className="h-5 w-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                    />
                  </svg>
                </div>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleEmailChange}
                  className={`block w-full pl-10 pr-3 py-3 border rounded-lg focus:ring-2 transition-colors ${
                    emailError
                      ? "border-red-500 focus:ring-red-500 focus:border-red-500"
                      : "border-gray-300 focus:ring-indigo-500 focus:border-indigo-500"
                  }`}
                  required
                />
              </div>
              {emailError && (
                <p className="mt-1 text-sm text-red-600">{emailError}</p>
              )}
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg
                    className="h-5 w-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>
                <input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={mutation.isPending}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold py-3 px-4 rounded-lg hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
            >
              {mutation.isPending ? (
                <span className="flex items-center justify-center">
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Logging in...
                </span>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{" "}
              <a href="#" className="text-indigo-600 hover:text-indigo-700 font-medium">
                Contact Admin
              </a>
            </p>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="mt-6 text-center">
          <p className="text-white/80 text-sm">Secure login with encrypted credentials</p>
        </div>
      </div>
    </div>
  );
}
