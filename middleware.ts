import { type NextRequest, NextResponse } from "next/server";

// Routes that require authentication
const PROTECTED_PREFIXES = [
  "/dashboard",
  "/content-assistant",
  "/storytelling",
  "/ideation",
  "/ai-tools",
  "/design-tools",
  "/multimedia-experiences",
  "/interactive-media",
  "/personalized-assistants",
  "/games-virtual-worlds",
  "/creator-analytics",
  "/subscription",
];

// Auth cookie/localStorage key written by useAuthStore (zustand persist)
const AUTH_STORAGE_KEY = "luminary-auth-store";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isProtected = PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(prefix + "/")
  );

  if (!isProtected) return NextResponse.next();

  // Zustand persist stores in localStorage (client-side only), so we use a
  // lightweight cookie written by the login page as the auth signal.
  const authCookie = request.cookies.get("luminary-auth");
  if (!authCookie?.value) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
