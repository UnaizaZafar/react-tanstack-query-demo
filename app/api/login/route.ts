import { NextResponse } from "next/server";
import AUTH from "@/app/services/auth";
export async function POST(req: Request) {
  const body = await req.json();

  // Call your AUTH.login here
  const response = await AUTH.login(body);
  const token = response.data.accessToken;

  const res = NextResponse.json({ success: true });

  // SET COOKIE ON SERVER
  res.cookies.set({
    name: "token",
    value: token,
    path: "/",
    httpOnly: true,
  });

  return res;
}
