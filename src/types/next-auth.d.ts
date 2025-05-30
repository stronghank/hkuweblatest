export declare module "next-auth" {
    interface User {
        id?: string | null;
        uid: string;
        hkuno?: string;
        name?: string | null;
        email?: string | null;
        image?: string | null;
        account_type?: string;
        roles: string[];
        isAdmin?: boolean;
    }

    interface Session {
        accessToken?: string;
        user: User;
        sessionId?: string;
    }
}

export declare module "next-auth/jwt" {
    interface JWT {
        id?: string;
        uid: string;
        hkuno?: string;
        accessToken?: string;
        account_type?: string;
        roles: string[];
        isAdmin?: boolean;
    }
}
