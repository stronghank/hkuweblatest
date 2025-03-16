-- Temporary table to hold JSON data (example structure)
CREATE TABLE #JsonData (
    Id INT,
    Journal VARCHAR(MAX),
    Title VARCHAR(MAX),
    Year INT,
    Abstract VARCHAR(MAX),
    PrincipalInvestigator VARCHAR(100),
    PIDepartment VARCHAR(100),
    PIRemarks VARCHAR(50),
    DataSource VARCHAR(255),
    Population VARCHAR(MAX),
    SampleSize VARCHAR(255),
    Remark VARCHAR(255),
    DOI VARCHAR(100),
    Authors VARCHAR(255),
    Status VARCHAR(45)
);

-- Insert JSON data into the temporary table
INSERT INTO #JsonData (Id, Journal, Title, Year, Abstract, PrincipalInvestigator, PIDepartment, PIRemarks, DataSource, Population, SampleSize, Remark, DOI, Authors, Status)
VALUES
(24379612, 'World journal of gastroenterology', 'Prevention of hepatocellular carcinoma in chronic viral hepatitis B and C infection.', 2013,
 'Hepatocellular carcinoma (HCC) is a leading cause of cancer-related mortality worldwide...',
 'Yuen MF', 'Department of Medicine, The University of Hong Kong-Shenzhen Hospital', NULL,
 'clinical medicine', 'individuals with chronic HBV and HCV infection', '', NULL,
 '10.3748/wjg.v19.i47.8887', 'Lu T, Seto WK, Zhu RX, Lai CL, Yuen MF', 'success');

-- Update statement to modify the records based on the temporary table
UPDATE hkuwebcatalog.collection
SET 
    [Journal] = COALESCE(j.[Journal], hkuwebcatalog.collection.[Journal]),
    [Title] = COALESCE(j.[Title], hkuwebcatalog.collection.[Title]),
    [Year] = COALESCE(j.[Year], hkuwebcatalog.collection.[Year]),
    [Abstract] = COALESCE(j.[Abstract], hkuwebcatalog.collection.[Abstract]),
    [PrincipalInvestigator] = COALESCE(j.[PrincipalInvestigator], hkuwebcatalog.collection.[PrincipalInvestigator]),
    [PIDepartment] = COALESCE(j.[PIDepartment], hkuwebcatalog.collection.[PIDepartment]),
    [PIRemarks] = COALESCE(j.[PIRemarks], hkuwebcatalog.collection.[PIRemarks]),
    [DataSource] = COALESCE(j.[DataSource], hkuwebcatalog.collection.[DataSource]),
    [Population] = COALESCE(j.[Population], hkuwebcatalog.collection.[Population]),
    [SampleSize] = COALESCE(j.[SampleSize], hkuwebcatalog.collection.[SampleSize]),
    [Remark] = COALESCE(j.[Remark], hkuwebcatalog.collection.[Remark]),
    [DOI] = COALESCE(j.[DOI], hkuwebcatalog.collection.[DOI]),
    [Authors] = COALESCE(j.[Authors], hkuwebcatalog.collection.[Authors]),
    [Status] = COALESCE(j.[Status], hkuwebcatalog.collection.[Status]),
    [LastModifyDt] = GETDATE()  -- Automatically set to current date and time
FROM #JsonData j
WHERE hkuwebcatalog.collection.[Id] = j.Id;

-- Clean up the temporary table
DROP TABLE #JsonData;