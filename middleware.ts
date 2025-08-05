// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const isAuthenticated = request.cookies.has("jwtToken");

  const { pathname } = request.nextUrl;
  console.log(pathname);

  const publicRoutes = ["/login", "/signup"];

  const isPublicRoute = publicRoutes.includes(pathname);

  if(pathname === '/'){
    if(isAuthenticated){
        return NextResponse.redirect(new URL("/main", request.url));
    }else{
        return NextResponse.redirect(new URL("/login", request.url));
    }
  }
  if (!isAuthenticated) {
    if (!isPublicRoute) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }
  else {
    if (isPublicRoute) {
      return NextResponse.redirect(new URL("/main", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
