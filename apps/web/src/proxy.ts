import type { NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { env } from "@/env";
import { routing } from "@/i18n/routing";
import { buildCsp } from "@/lib/csp";

const handleI18nRouting = createMiddleware(routing);

export default function proxy(req: NextRequest): NextResponse {
  const nonce = btoa(crypto.randomUUID());
  const csp = buildCsp(nonce, {
    dev: env.NODE_ENV === "development",
    https: env.APP_URL.startsWith("https:"),
  });
  // next-intl copies the request headers into NextResponse.next({ request }), so Next sees the nonce.
  req.headers.set("x-nonce", nonce);
  req.headers.set("Content-Security-Policy", csp);

  const res = handleI18nRouting(req);
  res.headers.set("Content-Security-Policy", csp);
  return res;
}

export const config = {
  // API routes, Next internals and static files skip the proxy.
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
