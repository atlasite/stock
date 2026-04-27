export { default } from "next-auth/middleware";

export const config = {
  matcher: [
    /*
     * Match toutes les routes SAUF :
     * - /login, /register
     * - /api/auth (NextAuth)
     * - /api/auth/register
     * - /_next (Next.js internals)
     * - /favicon.ico, fichiers statiques
     */
    "/((?!login|register|forgot-password|reset-password|api/auth|_next/static|_next/image|favicon.ico|.*\\..*).*)",
  ],
};
