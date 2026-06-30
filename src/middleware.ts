import { auth } from "@/auth";

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const isApiAuthRoute = req.nextUrl.pathname.startsWith("/api/auth");
  const isAdminRoute = req.nextUrl.pathname.startsWith("/admin");
  const isLoginRoute = req.nextUrl.pathname === "/admin/login";

  if (isApiAuthRoute) return;

  // If trying to access admin routes
  if (isAdminRoute) {
    if (!isLoggedIn && !isLoginRoute) {
      return Response.redirect(new URL("/admin/login", req.nextUrl));
    }

    if (isLoggedIn && isLoginRoute) {
      return Response.redirect(new URL("/admin", req.nextUrl));
    }
  }

  return;
});

export const config = {
  matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
};
