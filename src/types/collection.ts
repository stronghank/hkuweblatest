export interface ResearchData {
    Id: number;
    Index: number;
    Title: string;
    Journal: string;
    Year: number;
    SampleSize: string;
    Population: string;
    DataSource: string;
    StudyType: string;
    FeasibilityCategory: string;
    PrincipalInvestigator: string;
    PIDepartment: string;
    DOI: string;
    Authors: string;
}

export type FilterInputType = "text" | "multiselect" | "range";

export interface ColumnConfig {
    field: keyof ResearchData; // Field name in the data object
    label: string; // Column header text
    sortable?: boolean; // Whether the column is sortable
    visible?: boolean; // Whether the column is visible
    inputType?: FilterInputType; // Type of input control
    options?: string[]; // Options for filtering
    width?: string; // Width of the column (e.g., "200px")
}
