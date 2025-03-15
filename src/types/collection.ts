export interface ResearchData {
    Id: number;
    Index: number;
    Title: string;
    Journal: string;
    Year: number;
    SampleSize: string;
    Population: string;
    DataSource: string;
    PrincipalInvestigator: string;
    PIDepartment: string;
    DOI: string;
    Authors: string;
}

export interface ColumnConfig {
    field: keyof ResearchData; // Field name in the data object
    label: string; // Column header text
    sortable?: boolean; // Whether the column is sortable
    visible?: boolean; // Whether the column is visible
}
