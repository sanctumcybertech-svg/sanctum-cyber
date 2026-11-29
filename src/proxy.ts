import { NextResponse, type NextRequest } from "next/server";

/**
 * Optimistic gate for the admin area: bounce visitors without a session cookie
 * to the login page. Real authorisation happens server-side in requireStaff().
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/admin/login") return NextResponse.next();
  if (!request.cookies.has("sc_session")) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    url.search = "";
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
