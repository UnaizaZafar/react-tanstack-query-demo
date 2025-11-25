"use client";
import { useRouter } from "next/navigation";
import { User } from "@/app/services/auth";
import { useQuery } from "@tanstack/react-query";
export default function DashboardPage() {
  const router = useRouter();
  const { data, isLoading, isError } = useQuery<User>({
    queryKey: ["user"],
    queryFn: async () => {
      const storedUser = localStorage.getItem("user");
      const token = localStorage.getItem("token");
      if (!token || !storedUser) {
        router.push("/login");
        throw new Error("Not logged in");
      }
      return JSON.parse(storedUser) as User;
    },
    staleTime: Infinity,
  });
  if (isLoading) return <div>Loading...</div>;
  if (isError || !data) return <div>Error Loading Dashboard</div>;
  const handleLogout = () => {
    // Clear localStorage
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");

    // Redirect to login
    router.push("/login");
  };
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <p>
        Welcome, <strong>{data.name || data.email}</strong>!
      </p>
      <p>Email: {data.email}</p>
      <p>Verified: {data.isVerified ? "Yes" : "No"}</p>
      <button onClick={handleLogout} className="border rounded-xl cursor-pointer px-2 py-1">Logout</button>
    </div>
  );
}
