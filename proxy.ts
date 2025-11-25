import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
export function proxy(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  // Already logged in → redirect away from login
  if (req.nextUrl.pathname === "/login" && token) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  // Not logged in → block protected routes
  if (!token && req.nextUrl.pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/login", req.url));
  }
  
  return NextResponse.next();
}
export const config = {
  matcher: ["/dashboard"],
};
