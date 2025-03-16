import { ColumnConfig } from "./types/collection";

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
            };
            source: {
                title: string;
                subtitle: string;
            };
            contact: {};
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
                    { field: "Title", label: "Title", visible: true },
                    { field: "Journal", label: "Journal", visible: false },
                    {
                        field: "SampleSize",
                        label: "Sample Size",
                        visible: true,
                    },
                    { field: "Population", label: "Population", visible: true },
                    { field: "Year", label: "Year", visible: true },
                    {
                        field: "PrincipalInvestigator",
                        label: "Principal Investigator",
                        visible: true,
                    },
                    {
                        field: "PIDepartment",
                        label: "PI Department",
                        visible: false,
                    },
                    {
                        field: "DataSource",
                        label: "Data Source",
                        visible: false,
                    },
                ],
            },
            source: {
                title: "Source Management",
                subtitle: "Submit new research data to the database",
            },
            contact: {},
        },
    },
    features: {
        search: {
            debounceDelay: 350,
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
