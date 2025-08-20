import {
  convexAuthNextjsMiddleware,
  createRouteMatcher,
  nextjsMiddlewareRedirect,
  isAuthenticatedNextjs,
} from "@convex-dev/auth/nextjs/server";

const isPublicPage = createRouteMatcher(["/auth", "/signup"]);

export const config = {
  matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
};

export default convexAuthNextjsMiddleware(async (request, ctx) => {
  const url = request.nextUrl;

  // ✅ Allow Convex to handle /api/auth and related routes
  const pathname = url.pathname;
  if (pathname.startsWith("/api/auth")) {
    // Skip custom logic — Convex will proxy this request
    return;
  }

  // Your auth logic
  const authState = await ctx.convexAuth.isAuthenticated();
  const pageIsPublic = isPublicPage(request);

  if (!pageIsPublic && !authState) {
    return nextjsMiddlewareRedirect(request, "/auth");
  }

  if (pageIsPublic && authState) {
    return nextjsMiddlewareRedirect(request, "/");
  }

  // If no redirect, proceed
});
