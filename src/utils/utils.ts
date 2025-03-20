import { Role } from "@/pages/api/auth/[...nextauth]";
import { ResearchData } from "@/types/collection";
import { User } from "next-auth";

export function capitalizeTitle(title: string) {
    return title.charAt(0).toUpperCase() + title.slice(1).toLowerCase();
}

export function isAdminUser(user: User | null) {
    if (!user) return false;
    return (
        user.roles.includes(Role.LibraryAdmin) ||
        user.roles.includes(Role.SystemAdmin)
    );
}

export function hasActiveFilters(filters: Record<string, string>): boolean {
    return Object.values(filters).some((value) => value !== "");
}

export const delay = (ms: number): Promise<void> => {
    return new Promise((resolve) => setTimeout(resolve, ms));
};
