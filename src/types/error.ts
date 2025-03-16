export type ErrorType =
    | "not-found"
    | "unauthorized"
    | "server-error"
    | "forbidden"
    | "maintenance"
    | "default";

export interface ErrorOption {
    title: string;
    message: string;
    recommendation?: string;
    statusCode?: number;
    icon?: string;
}
