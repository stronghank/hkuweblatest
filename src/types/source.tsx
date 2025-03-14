export // Define the type for paper summary
interface PaperSummary {
    uid: string;
    title: string;
    pubdate: string;
    journal: string;
    authors: string[];
    doi: string;
    [key: string]: any;
}

// Define the type for search form
export interface SearchForm {
    title: string;
    journal: string;
    year: string;
}

// Define the form data type
export interface FormData {
    index: string;
    journal: string;
    title: string;
    year: string;
    abstract: string;
    principalInvestigator: string;
    piDepartment: string;
    piRemarks: string;
    dataSource: string;
    population: string;
    sampleSize: string;
    remark: string;
    doi: string;
    authorName: string;
    authorEmail: string;
    authorsList: string[];
}

export type ViewState = "search" | "results" | "form";
