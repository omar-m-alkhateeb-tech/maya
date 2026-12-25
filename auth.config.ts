import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  pages: { signIn: "/login" },
  session: { strategy: "jwt", maxAge: 8 * 60 * 60 },
  providers: [],
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const loggedIn = Boolean(auth?.user?.email);
      if (nextUrl.pathname.startsWith("/dashboard")) return loggedIn;
      if (loggedIn && nextUrl.pathname === "/login")
        return Response.redirect(new URL("/dashboard", nextUrl));
      return true;
    },
  },
} satisfies NextAuthConfig;
