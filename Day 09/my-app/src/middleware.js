import { NextResponse } from "next/server";
export function middleware(request) {
  const { pathname } = request.nextUrl;
  const session = request.cookies.get("user_session")?.value;
  if (pathname.startsWith("/dashboard") && !session) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  if (
    (pathname === "/login" || pathname === "/register" || pathname === "/") &&
    session
  ) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }
  return NextResponse.next();
}
export const config = {
  matcher: ["/", "/login", "/register", "/dashboard/:path*"],
};