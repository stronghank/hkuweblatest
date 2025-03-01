export interface ResearchData {
  Id: number;
  Title: string;
  Journal: string;
  DataSource: string;
  Year: number;
  SampleSize: string;
  PrincipalInvestigator: string;
  PIDepartment: string;
  DOI: string;
}

export interface FilterValues {
  title: string;
  dataSource: string;
  journal: string;
  year: string;
  sampleSize: string;
  principalInvestigator: string;
  pidDepartment: string;
}
