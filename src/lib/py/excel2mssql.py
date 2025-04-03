import pandas as pd

# Read the Excel file
file_path = 'Updated_Revised_master_data_April_v4.xlsx'
data = pd.read_excel(file_path)

# Prepare the SQL INSERT statements
insert_statements = []

for index, row in data.iterrows():
    # Create a SQL INSERT statement for each row
    insert_statement = "INSERT INTO [collection] VALUES ("
    
    # Collect values for each column, handling None values and formatting
    values = [
        f"{int(row['Index'])}" if pd.notnull(row['Index']) and isinstance(row['Index'], (int, float)) else "NULL",  # [Index]
        f"'{row['Journal'].replace('\'', '\'\'')}'" if pd.notnull(row['Journal']) else "NULL",  # [Journal]
        f"'{row['Title'].replace('\'', '\'\'')}'" if pd.notnull(row['Title']) else "NULL",  # [Title]
        f"{int(row['Year'])}" if pd.notnull(row['Year']) and isinstance(row['Year'], (int, float)) else "NULL",  # [Year]
        f"'{row['Abstract'].replace('\'', '\'\'')}'" if pd.notnull(row['Abstract']) else "NULL",  # [Abstract]
        f"'{row['PrincipalInvestigator'].replace('\'', '\'\'')}'" if pd.notnull(row['PrincipalInvestigator']) else "NULL",  # [PrincipalInvestigator]
        f"'{row['PI Department'].replace('\'', '\'\'')}'" if pd.notnull(row['PI Department']) else "NULL",  # [PIDepartment]
        f"'{row['PI Remarks'].replace('\'', '\'\'')}'" if pd.notnull(row['PI Remarks']) else "NULL",  # [PIRemarks]
        f"'{row['Study Type'].replace('\'', '\'\'')}'" if pd.notnull(row['Study Type']) else "NULL",  # [Data Type]
        f"'{row['DataSource'].replace('\'', '\'\'')}'" if pd.notnull(row['DataSource']) else "NULL",  # [DataSource]
        f"'{row['Population'].replace('\'', '\'\'')}'" if pd.notnull(row['Population']) else "NULL",  # [Population]
        f"'{str(row['SampleSize']).replace('\'', '\'\'')}'" if pd.notnull(row['SampleSize']) else "NULL",  # [SampleSize]
        f"'{row['Feasibility of Sharing'].replace('\'', '\'\'')}'" if pd.notnull(row['Feasibility of Sharing']) else "NULL",  # [Feasibility]
        f"'{row['DOI'].replace('\'', '\'\'')}'" if pd.notnull(row['DOI']) else "NULL",  # [DOI]
        f"'{row['Authors'].replace('\'', '\'\'')}'" if pd.notnull(row['Authors']) else "NULL",  # [Authors]
        "NULL",  # [Status] - No corresponding Excel column provided
        f"'{row['Study Type'].replace('\'', '\'\'')}'" if pd.notnull(row['Study Type']) else "NULL",  # [Study Type]
        f"'{row['Social Links'].replace('\'', '\'\'')}'" if pd.notnull(row['Social Links']) else "NULL",  # [SocialLink]
        f"'{row['Feasibility of Sharing'].replace('\'', '\'\'')}'" if pd.notnull(row['Feasibility of Sharing']) else "NULL",  # [Feasibility]
        f"'{row['Feasibility category'].replace('\'', '\'\'')}'" if pd.notnull(row['Feasibility category']) else "NULL",  # [Feasibility category]
        "NULL",  # [ExternalId] - Assuming no corresponding Excel column
        f"'{row['CreateDt']}'" if pd.notnull(row['CreateDt']) else "NULL",  # [CreateDt]
        f"'{row['LastModifyDt']}'" if pd.notnull(row['LastModifyDt']) else "NULL",  # [LastModifyDt]
        f"'{row['CreatedBy'].replace('\'', '\'\'')}'" if pd.notnull(row['CreatedBy']) else "NULL"  # [CreatedBy]
    ]
    
    # Join values and finalize the statement
    insert_statement += ", ".join(values) + ");"
    insert_statements.append(insert_statement)

# Write the SQL statements to a file with UTF-8 encoding
with open('insert_statements.sql', 'w', encoding='utf-8') as file:
    for statement in insert_statements:
        file.write(statement + '\n')

print("SQL INSERT statements generated and saved to 'insert_statements.sql'.")