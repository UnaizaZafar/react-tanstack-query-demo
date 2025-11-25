"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import Register from "./components/Register";
// type User = {
//   id: number;
//   name: string;
//   email: string;
// };
// const fetchUsers = async (): Promise<User[]> => {
//   const res = await fetch("https://jsonplaceholder.typicode.com/users");
//   if (!res.ok) throw new Error("Failed to fetch users");
//   return res.json();
// };
// const createUser = async (newUser: { name: string; email: string }) => {
//   const res = await fetch("https://jsonplaceholder.typicode.com/users", {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(newUser),
//   });
//   if (!res.ok) throw new Error("Failed to create user");
//   return res.json();
// };
export default function Home() {
  const queryClient = useQueryClient();

  const userData = useQuery({
    queryKey: ["users"],
    queryFn: () => {
      return fetch("https://jsonplaceholder.typicode.com/users").then(
        (response) => response.json()
      );
    },
    enabled: false,
  });
  // const { data: users, isLoading } = useQuery<User[]>({
  //   queryKey: ["users"],
  //   queryFn: fetchUsers,
  // });
  // const mutation = useMutation({
  //   mutationFn: createUser,
  //   onSuccess: () => {
  //     queryClient.invalidateQueries({ queryKey: ["users"] });
  //   },
  //   onError: (error) => {
  //     console.error("Create failed", error);
  //   },
  // });
  // const [name, setName] = useState("");
  // const [email, setEmail] = useState("");
  // const addUser = () => {
  //   mutation.mutate({ name, email });
  //   setName("");
  //   setEmail("");
  // };
  return (
    <>
      <div>
        <button onClick={() => userData.refetch()}>Get Users</button>
        <div>
          {userData.isFetching && <div>Fetching user data...</div>}
          {userData.isError && <div>{`Error get data!!!`}</div>}
          {userData.data &&
            userData.data.length > 0 &&
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            userData.data.map((user: any, id: number) => (
              <div key={id}>{user.name}</div>
            ))}
        </div>
      </div>
      <Register />
      {/* Mutate */}
      {/* <div>
        <h2>Users</h2>
        {isLoading ? (
          <div>Loading...</div>
        ) : (
          users?.map((u) => <div key={u.id}>{u.name}</div>)
        )}
        <hr />
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="name"
        />
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="email"
        />
        <button onClick={addUser} disabled={mutation.isLoading}>
          {mutation.isLoading ? "Adding..." : "Add User"}
        </button>
        {mutation.isError && <div>Error adding user</div>}
      </div> */}
    </>
  );
}
