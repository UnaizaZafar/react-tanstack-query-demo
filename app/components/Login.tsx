"use client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";
import AUTH from "../services/auth";
import { ApiResponse, AuthResponse, LoginPayload } from "../services/auth";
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
      console.log("Data", response.data);
      const { user, accessToken, refreshToken } = response.data;
      // localStorage.setItem("token", accessToken);

      document.cookie = `token=${accessToken}; path=/;`;

      // document.cookie = `token=${accessToken}; path=/; max-age=86400;`;
      //if we want the cookie to expire after a certain time then add max-age
      // This keeps the cookie for 1 day (24 hours = 86400 seconds)
      // Even if the browser is closed.

      localStorage.setItem("refreshToken", refreshToken);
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate(form);
  };
  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <input
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        required
      />

      <input
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        required
      />

      <button type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? "Logging in..." : "Login"}
      </button>
    </form>
  );
}
