export interface ResearchData {
    Id: number;
    Title: string;
    Journal: string;
    SampleSize: string;
    Population: string;
    DataSource: string;
    Year: number;
    PrincipalInvestigator: string;
    PIDepartment: string;
    DOI: string;
}

export interface ColumnConfig {
    field: keyof ResearchData; // Field name in the data object
    label: string; // Column header text
    sortable?: boolean; // Whether the column is sortable
    visible?: boolean; // Whether the column is visible
}
