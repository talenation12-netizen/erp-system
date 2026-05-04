import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const isDashboard = req.nextUrl.pathname.startsWith("/dashboard");
  
  // Note: Supabase cookies are usually named 'sb-xxx-auth-token' 
  // but this check works for a basic "is logged in" test.
  const authCookie = req.cookies.get("sb-access-token");

  if (isDashboard && !authCookie) {
    return NextResponse.redirect(new URL("/auth/signup", req.url));
  }

  return NextResponse.next();
}

// This tells Next.js to only run the middleware on these specific routes
export const config = {
  matcher: ["/dashboard/:path*", "/finance/:path*", "/hr/:path*", "/inventory/:path*"],
};
