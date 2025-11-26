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
  console.log("authData", authData);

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
    router.replace("/login");
  };
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between py-4 px-6 bg-black">
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <button
          onClick={handleLogout}
          className="rounded-lg cursor-pointer px-4 py-1 bg-red-800 text-white"
        >
          Logout
        </button>
      </div>
      <div className="p-12 flex flex-col gap-4">
        <p className="text-xl font-medium ">
          Welcome,{" "}
          <span className="font-bold text-2xl">{user.name || user.email}</span>!
        </p>
        <div className="flex items-center justify-between py-3 border-b border-gray-100">
          <span className="text-gray-600 font-medium">Role</span>
          <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm font-semibold">
            {user.role}
          </span>
        </div>
        <div className="flex items-center justify-between py-3 border-b border-gray-100">
          <span className="text-gray-600 font-medium">Email</span>
          <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm font-semibold">
            {user.email}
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
        {/* <p>Email: {user.email}</p>
        <p>Verified: {user.isVerified ? "Yes" : "No"}</p> */}
      </div>
    </div>
  );
}
