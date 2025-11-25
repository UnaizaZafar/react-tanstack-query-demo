"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
type RegisterUserInput = {
  email: string;
  password: string;
  name?: string;
  role?: string;
};
type RegisterUserResponse = {
  message: string;
  userId?: number;
};
const registerUser = async (
  userData: RegisterUserInput
): Promise<RegisterUserResponse> => {
  userData.role = "USER";
  console.log("user data", userData);
  const res = await fetch("https://padel-be.vercel.app/api/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });
const data = await res.json(); // read the response first

  if (!res.ok) {
    throw data; // 👈 throw actual API error JSON
  }

  return data;
  // if (!res.ok) {
  //   const errorData = await res.json();
  //   throw errorData;
  //   // throw new Error("Registration failed");
  // }

  // return res.json();
};
export default function Register() {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: registerUser,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      alert("User registered successfully!");
    },
    onError: (error: { message?: string; error?: string }) => {
      alert(`Registration failed: ${error.error || error.message}`);
    },
  });
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const userData = Object.fromEntries(formData) as RegisterUserInput;
    mutation.mutate(userData);
  };
  return (
    <form onSubmit={handleSubmit}>
      <input type="text" name="name" placeholder="Username" required />
      <input type="email" name="email" placeholder="Email" required />
      <input type="password" name="password" placeholder="Password" required />

      <button type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? "Registering..." : "Register"}
      </button>
    </form>
  );
}
