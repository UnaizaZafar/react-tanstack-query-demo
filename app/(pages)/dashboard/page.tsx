"use client";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { AuthResponse } from "@/app/services/auth";
import { getCookieJSON, deleteCookie } from "@/app/lib/cookies";
interface LoginCreds {
  email: string;
}
export default function DashboardPage() {
  const router = useRouter();
  const { data: authData, isLoading: isLoadingAuth } = useQuery<AuthResponse>({
    queryKey: ["authData"],
    queryFn: async () => {
      const data = getCookieJSON<AuthResponse>("authData");
      if (!data) {
        router.push("/login");
        throw new Error("Not Logged in");
      }
      return data;
    },
    staleTime: Infinity,
  });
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
      <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  if (isError)
    return (
      <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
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
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <p>
        Welcome, <strong>{user.name || user.email}</strong>!
      </p>
      <p>Email: {user.email}</p>
      <p>Verified: {user.isVerified ? "Yes" : "No"}</p>
      <button
        onClick={handleLogout}
        className="border rounded-xl cursor-pointer px-2 py-1"
      >
        Logout
      </button>
    </div>
  );
}
