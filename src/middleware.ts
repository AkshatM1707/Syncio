import {
    convexAuthNextjsMiddleware,
    createRouteMatcher,
    nextjsMiddlewareRedirect,
    isAuthenticatedNextjs
  } from "@convex-dev/auth/nextjs/server";
import { todo } from "node:test";
   
  const isPublicPage = createRouteMatcher(["/auth", "/signup"]);
  
  export default convexAuthNextjsMiddleware(async (request) => {
    const authState = await isAuthenticatedNextjs();
    const pageIsPublic = isPublicPage(request);
    console.log(pageIsPublic);
    
    if(!pageIsPublic && !authState) {
      return nextjsMiddlewareRedirect(request, "/auth");
    }

    if(pageIsPublic && authState) {
      return nextjsMiddlewareRedirect(request, "/");
    }
    
    
  });
   
  export const config = {
    // The following matcher runs middleware on all routes
    // except static assets.
    matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
  };