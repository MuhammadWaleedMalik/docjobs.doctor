import { getToken } from "next-auth/jwt";
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  if (await getToken({ req: request })) return NextResponse.next();
  const origin = process.env.NEXTAUTH_URL || request.nextUrl.origin;
  const signIn = new URL("/auth/login", origin);
  signIn.searchParams.set("callbackUrl", request.nextUrl.pathname + request.nextUrl.search);
  return NextResponse.redirect(signIn);
}

export const config = { matcher: ["/dashboard/:path*"] };
