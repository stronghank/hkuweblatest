// import axios from 'axios';
// import type { NextAuthOptions, Profile, RequestInternal } from 'next-auth';
// import CredentialsProvider from 'next-auth/providers/credentials';
// import NextAuth from 'next-auth';
// import KeycloakProvider from 'next-auth/providers/keycloak';
// import { profile } from 'console';

// export enum Role {
//   User = 'Role_Webcatalog_HKUMed',
//   LibraryAdmin = 'Role_Webcatalog_Library_Admin',
//   SystemAdmin = 'Role_Webcatalog_System_Admin',
// }

// // Extend the Profile type
// interface KeycloakProfile extends Profile {
//   preferred_username?: string;
//   sub?: string;
// }

// async function getAdminAccessToken() {
//   const tokenUrl = `${process.env.NEXT_KEYCLOAK_ISSUER}/protocol/openid-connect/token`;
//   const params = new URLSearchParams();
//   params.append('client_id', process.env.NEXT_KEYCLOAK_ID!);
//   params.append('client_secret', process.env.NEXT_KEYCLOAK_SECRET!);
//   params.append('grant_type', 'client_credentials');
//   try {
//     const response = await axios.post(tokenUrl, params);
//     return (response.data as any).access_token;
//   } catch (error) {
//     console.error('Error getting admin access token:', error);
//     return null;
//   }
// }

// async function fetchAdditionalUserInfo(
//   userUUID: string,
//   adminAccessToken: string,
// ) {
//   const userUrl = `${process.env.NEXT_KEYCLOAK_URL}/admin/realms/${process.env.NEXT_KEYCLOAK_REALM}/users/${userUUID}`;
//   try {
//     const userResponse = await axios.get(userUrl, {
//       headers: { Authorization: `Bearer ${adminAccessToken}` },
//     });
//     return userResponse.data;
//   } catch (error) {
//     console.error('Error fetching additional user info:', error);
//     return null;
//   }
// }

// async function fetchUserRoles(userUUID: string, adminAccessToken: string) {
//   const rolesUrl = `${process.env.NEXT_KEYCLOAK_URL}/admin/realms/${process.env.NEXT_KEYCLOAK_REALM}/users/${userUUID}/role-mappings`;
//   try {
//     const rolesResponse = await axios.get(rolesUrl, {
//       headers: { Authorization: `Bearer ${adminAccessToken}` },
//     });
//     return rolesResponse.data;
//   } catch (error) {
//     console.error('Error fetching user roles:', error);
//     return null;
//   }
// }

// /**
//  * 
//  * @param role 权限对应的字符串
//  * @returns 该字符串是否对应已存在的权限
//  */
// function isValidRole(role: string): boolean {
//   return Object.values(Role).includes(role as Role);
// }

// export const authOptions: NextAuthOptions = {
//   providers: [
//     // KeycloakProvider({
//     //   clientId: process.env.NEXT_KEYCLOAK_ID!,
//     //   clientSecret: process.env.NEXT_KEYCLOAK_SECRET!,
//     //   issuer: process.env.NEXT_KEYCLOAK_ISSUER,
//     //   authorization: {
//     //     params: {
//     //       prompt: 'login', 
//     //     },
//     //   },
//     // }),
//     // TODO 假 Provider
//     CredentialsProvider({
//       name: "test",
//       credentials: {
//         username: {
//           label: "Username",
//           type: "text",
//         },
//         password: {
//           label: "Password",
//           type: "password",
//         },
//       },
//       async authorize(credentials: any, req: any) {
//         const { username, password } = credentials;
        
//         if (
//           username === "admin" &&
//           password === "admin"
//         ) {
//           return {
//             id: "1",
//             name: "Test Admin",
//             email: "admin@example.com",
//             roles: [Role.SystemAdmin]
//           }
//         } else if (
//           username === "test" &&
//           password === "test"
//         ) {
//           return {
//             id: "2",
//             name: "Test User",
//             email: "user@example.com",
//             roles: [Role.LibraryAdmin]
//           }
//         } else if (
//           username === "guest" &&
//           password === "guest"
//         ) {
//           return {
//             id: "3",
//             name: "Test Guest",
//             email: "guest@example.com",
//             roles: [Role.User]
//           }
//         }

//         return null;
//       }
//     })
//   ],
//   callbacks: {
//     async jwt({ token, account, profile, user }) {
//       if (account?.provider === "credentials" && user) {
//         console.log("credentials login")
//         // Credentials 登录处理
//         token.name = user.name;
//         token.email = user.email;
//         token.roles = user.roles;
//         token.isAdmin = user.roles.includes(Role.LibraryAdmin) || user.roles.includes(Role.SystemAdmin);
//         return token;
//       }

//       if (account && profile) {
//         const keycloakProfile = profile as KeycloakProfile;
//         token.uid = keycloakProfile.preferred_username || '';

//         console.log('Keycloak Profile:', keycloakProfile);

//         if (keycloakProfile.sub) {
//           const adminAccessToken = await getAdminAccessToken();
//           if (adminAccessToken) {
//             const userData: any = await fetchAdditionalUserInfo(
//               keycloakProfile.sub,
//               adminAccessToken,
//             );
//             if (userData) {
//               console.log('User Data:', userData);
//               token.hkuno = userData.attributes?.HKUno?.[0];
//               token.name =
//                 userData.attributes?.Name?.[0] || keycloakProfile.name;
//             }

//             const userRoles: any = await fetchUserRoles(
//               keycloakProfile.sub,
//               adminAccessToken,
//             );
//             if (userRoles) {
//               console.log('User Roles:', userRoles);
//               token.roles =
//                 userRoles.realmMappings?.map(
//                   (role: { name: string }) => role.name,
//                 ) || [];

//               // Check if user has at least one allowed role
//               const hasAllowedRole = (token as any).roles.some((role: string) =>
//                 isValidRole(role),
//               );
//               if (!hasAllowedRole) {
//                 throw new Error(
//                   'You do not have permission to access this system.',
//                 );
//               }

//               // Set isAdmin flag
//               token.isAdmin = (token as any).roles === Role.LibraryAdmin || (token as any).roles === Role.SystemAdmin;
//             }
//           } else {
//             console.error('Failed to obtain admin access token');
//           }
//         }
//       }
//       return token;
//     },
//     async session({ session, token }) {
//       if (session.user) {
//         (session.user as any).uid = token.uid as string;
//         (session.user as any).hkuno = token.hkuno as string;
//         (session.user as any).name = token.name as string;
//         (session.user as any).roles = token.roles as string[];
//         (session.user as any).isAdmin = token.isAdmin as boolean;
//       }
//       console.log('Options.ts return session: ', session);
//       return session;
//     },
//     async signIn({ user, account, profile, email, credentials }) {
//       if (account?.provider === "credentials" && user) {
//         console.log("credentials login")
//         return true;
//       }

//       const keycloakProfile = profile as KeycloakProfile;
//       console.log(user, account, profile, email, credentials);
//       if (keycloakProfile.sub) {
//         const adminAccessToken = await getAdminAccessToken();
//         if (adminAccessToken) {
//           const userRoles: any = await fetchUserRoles(
//             keycloakProfile.sub,
//             adminAccessToken,
//           );
//           if (userRoles) {
//             const roles =
//               userRoles.realmMappings?.map(
//                 (role: { name: string }) => role.name,
//               ) || [];
//             const hasAllowedRole = roles.some((role: string) =>
//               isValidRole(role),
//             );
//             if (!hasAllowedRole) {
//               return `${process.env.NEXT_PUBLIC_SUB_PATH}/auth/access-denied`;
//             }
//           }
//         }
//       }
//       return true;
//     },
//   },
//   pages: {
//     error: `/auth/error`,
//     signIn: `/auth/signin`,
//   },
// };

// export default NextAuth(authOptions);


import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export enum Role {
  User = 'Role_Webcatalog_HKUMed',
  LibraryAdmin = 'Role_Webcatalog_Library_Admin',
  SystemAdmin = 'Role_Webcatalog_System_Admin',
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
        
        if (
          username === "admin" &&
          password === "admin"
        ) {
          return {
            id: "1",
            name: "Test Admin",
            email: "admin@example.com",
            roles: [Role.SystemAdmin]
          }
        } else if (
          username === "test" &&
          password === "test"
        ) {
          return {
            id: "2",
            name: "Test User",
            email: "user@example.com",
            roles: [Role.LibraryAdmin]
          }
        } else if (
          username === "guest" &&
          password === "guest"
        ) {
          return {
            id: "3",
            name: "Test Guest",
            email: "guest@example.com",
            roles: [Role.User]
          }
        }

        return null;
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.roles = user.roles;
        token.isAdmin = user.roles.includes(Role.LibraryAdmin) || user.roles.includes(Role.SystemAdmin);
      }
      return token;
    },
    async session({ session, token}) {
      if (session.user) {
        (session.user as any).roles = token.roles as string[];
        (session.user as any).isAdmin = token.isAdmin as boolean;
      }
      return session;
    },
  },
  pages: {
    // signIn: `${process.env.NEXT_PUBLIC_SUB_PATH}/auth/login`,
    // error: `${process.env.NEXT_PUBLIC_SUB_PATH}/auth/error`,
    // signOut: `/`
  },
  // debug: true,
}

export default NextAuth(authOptions);