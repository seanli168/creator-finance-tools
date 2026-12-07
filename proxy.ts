import { NextRequest, NextResponse } from "next/server";

const CANONICAL_HOST = "creatorfinancehub.com";
const WWW_HOST = `www.${CANONICAL_HOST}`;

function normalizePath(pathname: string) {
  const lowercasePath = pathname.toLowerCase();
  const isFile = /\.[^/]+$/.test(lowercasePath);
  const isWellKnown = lowercasePath.startsWith("/.well-known/");

  if (isFile || isWellKnown || lowercasePath === "/") {
    return lowercasePath;
  }

  return `${lowercasePath.replace(/\/+$/, "")}/`;
}

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const hostname = url.hostname.toLowerCase();

  if (hostname !== CANONICAL_HOST && hostname !== WWW_HOST) {
    return NextResponse.next();
  }

  if (url.pathname.startsWith("/_next/")) {
    return NextResponse.next();
  }

  url.hostname = CANONICAL_HOST;
  url.protocol = "https:";
  url.pathname = normalizePath(url.pathname);

  if (url.href !== request.nextUrl.href) {
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}
