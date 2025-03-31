import { ColumnConfig } from "./types/collection";
import { ErrorType, ErrorOption } from "./types/error";

interface AppConfig {
    ui: {
        pages: {
            home: {
                title: string;
                subtitle: string;
            };
            collection: {
                title: string;
                subtitle: string;
                defaultColumns: ColumnConfig[];
                defaultColumnWidths: Record<string, string>;
            };
            source: {
                title: string;
                subtitle: string;
            };
            contact: {};
            upload: {
                title: string;
                subtitle: string;
            };
            error: {
                errorTypes: Record<ErrorType, ErrorOption>;
            };
        };
    };
    features: {
        search: {
            debounceDelay: number;
            threshold: number;
            distance: number;
        };
        pagination: {
            itemsPerPage: number;
        };
    };
    api: {};
}

const config: AppConfig = {
    ui: {
        pages: {
            home: {
                title: "Empowering Collaborative Research at HKUMed",
                subtitle:
                    "Discover, Share, and Innovate with Centralized Research Data",
            },
            collection: {
                title: "Library Collection",
                subtitle: "Browse and search through our research database",
                defaultColumns: [
                    {
                        field: "Title",
                        label: "Title",
                        visible: true,
                        inputType: "text",
                    },
                    {
                        field: "Journal",
                        label: "Journal",
                        visible: false,
                        inputType: "text",
                    },
                    {
                        field: "SampleSize",
                        label: "Sample Size",
                        visible: true,
                        inputType: "range",
                    },
                    {
                        field: "Population",
                        label: "Population",
                        visible: true,
                        inputType: "text",
                    },
                    {
                        field: "Year",
                        label: "Year",
                        visible: true,
                        inputType: "range",
                    },
                    {
                        field: "PrincipalInvestigator",
                        label: "Principal Investigator",
                        visible: true,
                        inputType: "text",
                    },
                    {
                        field: "PIDepartment",
                        label: "PI Department",
                        visible: false,
                        inputType: "text",
                    },
                    {
                        field: "DataSource",
                        label: "Data Source",
                        visible: false,
                        inputType: "text",
                    },
                    {
                        field: "StudyType",
                        label: "Study Type",
                        visible: true,
                        inputType: "text",
                    },
                    {
                        field: "Feasibility",
                        label: "Feasibility",
                        visible: true,
                        inputType: "text",
                    },
                ],
                defaultColumnWidths: {
                    Title: "300px",
                    Journal: "200px",
                    Year: "80px",
                    SampleSize: "150px",
                    Population: "200px",
                    PrincipalInvestigator: "200px",
                    PIDepartment: "180px",
                    DataSource: "150px",
                },
            },
            source: {
                title: "Source Management",
                subtitle: "Submit new research data to the database",
            },
            contact: {},
            upload: {
                title: "Upload Data",
                subtitle: "Upload new research data to the database",
            },
            error: {
                errorTypes: {
                    "not-found": {
                        title: "Page Not Found",
                        message:
                            "We couldn't find the page you were looking for.",
                        recommendation:
                            "Please check the URL or go back to the homepage.",
                        statusCode: 404,
                        icon: "🔍",
                    },
                    unauthorized: {
                        title: "Unauthorized Access",
                        message:
                            "You don't have permission to access this resource.",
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
                        recommendation:
                            "Please contact an administrator if you need access.",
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
                },
            },
        },
    },
    features: {
        search: {
            debounceDelay: 500,
            threshold: 0.4,
            distance: 100,
        },
        pagination: {
            itemsPerPage: 10,
        },
    },
    api: {},
};

export default config;
