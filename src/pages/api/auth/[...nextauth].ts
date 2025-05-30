import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { v4 as uuidv4 } from "uuid";

export enum Role {
    User = "Role_Webcatalog_HKUMed",
    LibraryAdmin = "Role_Webcatalog_Library_Admin",
    SystemAdmin = "Role_Webcatalog_System_Admin",
}

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: "credentials",
            credentials: {
                username: {
                    label: "Username",
                    type: "text",
                },
                password: {
                    label: "Password",
                    type: "password",
                },
            },
            async authorize(credentials: any) {
                const { username, password } = credentials;

                console.log(
                    `Checking credentials: username=${username}, password=${password}`
                );

                if (username === "admin" && password === "admin") {
                    return {
                        id: "1",
                        name: "Test Admin",
                        email: "admin@example.com",
                        roles: [Role.SystemAdmin],
                    };
                } else if (username === "test" && password === "test") {
                    return {
                        id: "2",
                        name: "Test User",
                        email: "user@example.com",
                        roles: [Role.LibraryAdmin],
                    };
                } else if (username === "guest" && password === "guest") {
                    return {
                        id: "3",
                        name: "Test Guest",
                        email: "guest@example.com",
                        roles: [Role.User],
                    };
                }

                console.log("No matching credentials found");
                return null;
            },
        }),
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.roles = user.roles;
                token.isAdmin =
                    user.roles.includes(Role.LibraryAdmin) ||
                    user.roles.includes(Role.SystemAdmin);
                token.sessionId = uuidv4();
            }
            return token;
        },
        async session({ session, token }) {
            if (session.user) {
                session.user.roles = token.roles as string[];
                session.user.isAdmin = token.isAdmin as boolean;
                session.user.id = (token && token.sub) || null;
                session.sessionId = token.sessionId as string;
            }

            return session;
        },
    },
    // pages: {
    //   signIn: `/auth/login`,
    //   error: `/auth/error`,
    // },
    debug: true,
};

export default NextAuth(authOptions);
