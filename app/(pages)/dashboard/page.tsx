"use client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AuthResponse, User } from "@/app/services/auth";
import { useQuery } from "@tanstack/react-query";
import { getCookieJSON, deleteCookie } from "@/app/lib/cookies";

interface LoginCreds {
  email: string;
}

export default function DashboardPage() {
  const router = useRouter();

  // Fetch auth data from cookies
  const { data: authData, isLoading: isLoadingAuth } = useQuery<AuthResponse>({
    queryKey: ["authData"],
    queryFn: async () => {
      const data = getCookieJSON<AuthResponse>("authData");
      if (!data) {
        router.push("/login");
        throw new Error("Not logged in");
      }
      return data;
    },
    staleTime: Infinity,
  });

  // Fetch login credentials from cookies
  const { data: loginCreds, isLoading: isLoadingCreds } = useQuery<LoginCreds>({
    queryKey: ["loginCreds"],
    queryFn: async () => {
      return getCookieJSON<LoginCreds>("loginCreds") || { email: "N/A" };
    },
    staleTime: Infinity,
  });

  const isLoading = isLoadingAuth || isLoadingCreds;
  const isError = !authData;

  if (isLoading)
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  if (isError)
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 text-lg">Error Loading Dashboard</p>
        </div>
      </div>
    );

  const user = authData!.user;

  const handleLogout = () => {
    // Clear localStorage
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");

    // Clear all cookies
    deleteCookie("token");
    deleteCookie("authData");
    deleteCookie("loginCreds");

    // Redirect to login
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Dashboard
              </h1>
              <p className="text-gray-600 mt-1">Welcome back, {user.name || user.email}!</p>
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-medium rounded-lg transition-colors shadow-md hover:shadow-lg"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Link
            href="/products"
            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-6 border border-gray-200 group"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Products</h3>
                <p className="text-gray-600">Browse our product catalog</p>
              </div>
              <div className="text-4xl group-hover:scale-110 transition-transform">🛍️</div>
            </div>
          </Link>
          <Link
            href="/orders"
            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-6 border border-gray-200 group"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Orders</h3>
                <p className="text-gray-600">View your order history</p>
              </div>
              <div className="text-4xl group-hover:scale-110 transition-transform">📦</div>
            </div>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* User Information Card */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl mr-4">
                {user.name?.[0]?.toUpperCase() || user.email[0].toUpperCase()}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">User Information</h2>
                <p className="text-gray-600 text-sm">Your account details</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <span className="text-gray-600 font-medium">Name</span>
                <span className="text-gray-900 font-semibold">{user.name || "N/A"}</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <span className="text-gray-600 font-medium">Email</span>
                <span className="text-gray-900 font-semibold">{user.email}</span>
              </div>
              {user.phone && (
                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                  <span className="text-gray-600 font-medium">Phone</span>
                  <span className="text-gray-900 font-semibold">{user.phone}</span>
                </div>
              )}
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <span className="text-gray-600 font-medium">Role</span>
                <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm font-semibold">
                  {user.role}
                </span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <span className="text-gray-600 font-medium">Verified</span>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    user.isVerified
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {user.isVerified ? "✓ Verified" : "✗ Not Verified"}
                </span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <span className="text-gray-600 font-medium">User ID</span>
                <span className="text-gray-900 font-semibold">#{user.id}</span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-gray-600 font-medium">Member Since</span>
                <span className="text-gray-900 font-semibold">
                  {new Date(user.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              </div>
            </div>
          </div>

          {/* Login Credentials & Auth Data Card */}
          <div className="space-y-6">
            {/* Login Credentials */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <span className="mr-2">🔐</span>
                Login Credentials
              </h2>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600 font-medium">Email</span>
                  <span className="text-gray-900 font-semibold">{loginCreds?.email || "N/A"}</span>
                </div>
                <p className="text-xs text-gray-500 mt-3 italic">
                  🔒 Password is never stored for security reasons
                </p>
              </div>
            </div>

            {/* Complete Auth Response */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <span className="mr-2">📋</span>
                Complete Auth Response
              </h2>
              <div className="bg-gray-900 rounded-lg p-4 overflow-auto max-h-64">
                <pre className="text-xs text-green-400 font-mono whitespace-pre-wrap">
                  {JSON.stringify(authData, null, 2)}
                </pre>
              </div>
              <p className="text-xs text-gray-500 mt-3">
                Complete object stored in cookies from login response
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
