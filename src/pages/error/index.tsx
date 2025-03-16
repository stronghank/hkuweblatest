import { useRouter } from "next/router";
import Head from "next/head";
import Link from "next/link";
import { useEffect, useState } from "react";
import { title } from "process";

// Define common error types with their messages and recommendations
const errorTypes = {
    "not-found": {
        title: "Page Not Found",
        message: "We couldn't find the page you were looking for.",
        recommendation: "Please check the URL or go back to the homepage.",
        statusCode: 404,
        icon: "🔍",
    },
    unauthorized: {
        title: "Unauthorized Access",
        message: "You don't have permission to access this resource.",
        recommendation:
            "Please log in or contact an administrator if you believe this is a mistake.",
        statusCode: 401,
        icon: "🔒",
    },
    "server-error": {
        title: "Server Error",
        message: "Something went wrong on our servers.",
        recommendation:
            "Please try again later or contact support if the issue persists.",
        statusCode: 500,
        icon: "⚠️",
    },
    forbidden: {
        title: "Access Forbidden",
        message:
            "You don't have sufficient permissions to access this resource.",
        recommendation: "Please contact an administrator if you need access.",
        statusCode: 403,
        icon: "🚫",
    },
    maintenance: {
        title: "Under Maintenance",
        message: "This section is currently under maintenance.",
        recommendation: "Please check back later.",
        statusCode: 503,
        icon: "🛠️",
    },
    default: {
        title: "An Error Occurred",
        message: "Something unexpected happened.",
        recommendation: "Please try again or contact support.",
        statusCode: 500,
        icon: "❗",
    },
};

interface ErrorProps {
    errorCode?: string;
    customMessage?: string;
    customTitle?: string;
    statusCode?: number;
}

const ErrorPage: React.FC<ErrorProps> = ({
    errorCode = "default",
    customMessage,
    customTitle,
    statusCode,
}) => {
    const router = useRouter();
    const [error, setError] = useState(errorTypes.default);
    const [countdown, setCountdown] = useState(10);

    useEffect(() => {
        // Get error code from query parameter if not provided as prop
        const queryErrorCode = router.query.code as string;
        const code = errorCode || queryErrorCode || "default";

        const queryMessage = router.query.message as string;
        const queryTitle = router.query.title as string;
        const queryStatusCode = Number(router.query.status);

        // Get the error type or default if not found
        const errorType =
            errorTypes[code as keyof typeof errorTypes] || errorTypes.default;

        // Use custom message/title if provided
        setError({
            ...errorType,
            title: customTitle || queryTitle || errorType.title,
            message: customMessage || queryMessage || errorType.message,
            statusCode: statusCode || queryStatusCode || errorType.statusCode,
        });

        // Set the countdown for auto-redirect
        const timer = setInterval(() => {
            setCountdown((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [errorCode, customMessage, customTitle, statusCode, router.query.code]);

    // Auto-redirect when countdown reaches zero
    useEffect(() => {
        if (countdown === 0) {
            router.push("/");
        }
    }, [countdown, router]);

    return (
        <>
            <Head>
                <title>Error | HKU Med Research Archive</title>
            </Head>

            <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center px-4 py-16">
                <div className="max-w-md w-full rounded-xl p-8 text-center">
                    <div className="text-6xl mb-6">{error.icon}</div>

                    <h1 className="text-3xl font-bold text-gray-800 mb-2">
                        {error.title}
                    </h1>

                    <div className="text-gray-500 mb-6">
                        <p className="text-xl mb-2">{error.message}</p>
                        <p className="text-sm">{error.recommendation}</p>

                        {error.statusCode && (
                            <div className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs mt-4">
                                Status Code: {error.statusCode}
                            </div>
                        )}
                    </div>

                    <div className="flex flex-col space-y-4">
                        <button
                            onClick={() => router.back()}
                            className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg text-gray-700 transition-colors"
                        >
                            Go Back
                        </button>

                        <Link
                            href="/"
                            className="px-4 py-2 bg-teal-600 hover:bg-teal-700 rounded-lg text-white transition-colors"
                        >
                            Return to Homepage
                            {countdown > 0 && (
                                <span className="ml-1 text-xs">
                                    ({countdown}s)
                                </span>
                            )}
                        </Link>

                        <Link
                            href="/contact"
                            className="px-4 py-2 border border-gray-300 hover:border-gray-400 rounded-lg text-gray-600 transition-colors"
                        >
                            Contact Support
                        </Link>
                    </div>
                </div>

                <div className="mt-8 text-sm text-gray-500">
                    If you continue experiencing issues, please contact the
                    administrator.
                </div>
            </div>
        </>
    );
};

export default ErrorPage;
