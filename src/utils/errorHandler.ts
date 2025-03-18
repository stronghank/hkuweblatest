import { ErrorType } from "@/types/error";
import { NextRouter } from "next/router";

interface ErrorOption {
    code?: ErrorType;
    message?: string;
    title?: string;
    statusCode?: number;
    redirect?: boolean;
}

/**
 * Handle errors by redirecting to the error page with appropriate parameters
 */
export const handleError = (router: NextRouter, options: ErrorOption = {}) => {
    const {
        code = "default",
        message,
        title,
        statusCode,
        redirect = true,
    } = options;

    // Build query parameters
    const query: Record<string, string> = { code };

    if (message) query.message = message;
    if (title) query.title = title;
    if (statusCode) query.status = statusCode.toString();

    // If redirect is true, navigate to error page
    if (redirect) {
        router.push({
            pathname: "/error",
            query,
        });
        return;
    }

    // Otherwise return the URL for programmatic handling
    return {
        pathname: "/error",
        query,
    };
};

/**
 * Log error to monitoring service (placeholder for implementation)
 */
export const logError = (error: Error, context: Record<string, any> = {}) => {
    // In production, you would send this to your monitoring service
    console.error("Error occurred:", error, context);

    // Example implementation with a service like Sentry:
    // Sentry.captureException(error, { extra: context });
};

/**
 * Helper to handle API fetch errors consistently
 */
export const handleFetchError = async (response: Response) => {
    if (!response.ok) {
        const contentType = response.headers.get("content-type");
        let errorData: { message?: string; error?: string } = {};

        try {
            if (contentType && contentType.includes("application/json")) {
                errorData = await response.json();
            } else {
                errorData.message = await response.text();
            }
        } catch (e) {
            errorData.message = "An unexpected error occurred";
        }

        const error = new Error(
            errorData.message ||
                errorData.error ||
                `API error: ${response.status}`
        );
        (error as any).status = response.status;
        throw error;
    }
    return response;
};

/**
 * Example usage pattern:
 *
 * try {
 *   const data = await fetchSomeData();
 *   // handle success
 * } catch (error) {
 *   logError(error, { source: 'fetchSomeData' });
 *   handleError(router, {
 *     code: error.status === 403 ? 'forbidden' : 'server-error',
 *     message: error.message
 *   });
 * }
 */
