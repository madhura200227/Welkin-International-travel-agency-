import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        // Placeholder authentication logic for development
        // In production, this would verify against MongoDB and bcrypt
        if (credentials?.email === "admin@welkintravels.com" && credentials?.password === "admin123") {
          return {
            id: "1",
            name: "Welkin Admin",
            email: "admin@welkintravels.com",
            role: "ADMIN" // Custom role property
          } as any;
        }
        return null;
      }
    })
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user && token.role) {
        (session.user as any).role = token.role;
      }
      return session;
    }
  },
  pages: {
    signIn: "/admin/login",
  },
  session: { strategy: "jwt" }
});
