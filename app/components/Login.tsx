"use client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";
import AUTH from "../services/auth";
import { ApiResponse, AuthResponse, LoginPayload } from "../services/auth";
import { setCookie, setCookieJSON } from "../lib/cookies";
export default function Login() {
  const router = useRouter();
  const [form, setForm] = useState<LoginPayload>({
    email: "",
    password: "",
  });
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
      const authData = response.data;
      console.log("authData", authData);
      const token = authData.token || authData.accessToken || "";
      const refreshToken = authData.refreshToken || "";
      const user = authData.user;

      if (!token) {
        console.error("No token found in response:", response);
        alert("Login failed: No token received");
        return;
      }
      setCookie("token", token, { maxAge: 86400 });
      localStorage.setItem("token", token);
      setCookieJSON("authData", authData, { maxAge: 85400 });
      setCookieJSON("loginCreds", { email: form.email }, { maxAge: 85400 });

      // document.cookie = `token=${accessToken}; path=/; max-age=86400;`;
      //if we want the cookie to expire after a certain time then add max-age
      // This keeps the cookie for 1 day (24 hours = 86400 seconds)
      // Even if the browser is closed.
      if (refreshToken) {
        localStorage.setItem("refreshToken", refreshToken);
      }
      localStorage.setItem("user", JSON.stringify(user));
      // alert("Logged in successfully!");

      router.replace("/dashboard");
    },
    onError: (error) => {
      console.log("Login error", error);
      const message = error?.message || "Login failed";

      alert(message);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate(form);
  };
  return (
    <div
      className="bg-linear-to-br from-blue-50 to-indigo-100 w-full h-screen flex items-center justify-center"
    >
      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center gap-6 max-w-100 w-full bg-white rounded-2xl p-6"
      >
        <h1 className="text-3xl font-semibold">Login</h1>
        <div className="flex flex-col gap-1 w-full">
          <label className="text-sm font-medium" htmlFor="email">
            Email Address
          </label>
          <input
            type="email"
            placeholder="Enter Email"
            value={form.email}
            className="bg-neutral-100 rounded-xl px-2 py-1 text-base border border-gray-100"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </div>
        <div className="flex flex-col gap-1 w-full">
          <label className="text-sm font-medium" htmlFor="password">
            Password
          </label>
          <input
            type="password"
            placeholder="Password"
            value={form.password}
            className="bg-neutral-100 rounded-xl px-2 py-1 text-base border border-gray-100"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
        </div>{" "}
        <button
          type="submit"
          disabled={mutation.isPending}
          className="bg-fuchsia-900 hover:bg-fuchsia-800 text-white text-base px-6 py-1 rounded-2xl cursor-pointer"
        >
          {mutation.isPending ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}
