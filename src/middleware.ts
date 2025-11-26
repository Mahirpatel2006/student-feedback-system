import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
    const path = request.nextUrl.pathname;
    const ispublicpath = path === "/" || path === "/login";

    const token = request.cookies.get("mylogintoken")?.value || "";

    
    if (!ispublicpath && !token) {
        return NextResponse.redirect(new URL("/login", request.url));
    }

    if (token) {

        let parsed;
        try {
            
            parsed = JSON.parse(token);
        } catch (err) {
         
            console.log("Cookie JSON parse error:", err);
            return NextResponse.redirect(new URL("/login", request.url));
        }

        const roll = parsed.role;   

        if (path.startsWith("/admin") && roll !== "ADMIN") {
            return NextResponse.redirect(new URL("/login", request.url))
        }
        if (path.startsWith("/register") && roll !== "ADMIN") {
            return NextResponse.redirect(new URL("/login", request.url))
        }
        if (path.startsWith("/teacher") && roll !== "TEACHER") {
            return NextResponse.redirect(new URL("/login", request.url))
        }
        if (path.startsWith("/principal") && roll !== "PRINCIPAL") {
            return NextResponse.redirect(new URL("/login", request.url))
        }
        if (path.startsWith("/student") && roll !== "STUDENT") {
            return NextResponse.redirect(new URL("/login", request.url))
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        "/",
        "/register",
        "/teacher/:path*",
        "/admin/:path*",
        "/principal/:path*",
        "/student/:path*"
    ],
};
