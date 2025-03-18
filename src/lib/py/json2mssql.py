import json
from datetime import datetime

# Load JSON data from the file with explicit UTF-8 encoding
with open('combined.json', 'r', encoding='utf-8') as file:
    data = json.load(file)

# Initialize an empty list to store SQL update statements
sql_statements = []

# Current timestamp for CreateDt and LastModifyDt
current_timestamp = datetime.now().strftime('%Y-%m-%d %H:%M:%S')

# Generate SQL update statements only for items with status 'success'
for item in data:
    if item.get("status") == 'success':  # Check if status is 'success'
        id_value = item.get("id")
        
        # Prepare year value safely
        year_value = item.get("publicationDate", "").split()[0] if item.get("publicationDate") else "NULL"
        
        # Start building the update statement
        sql = f"""
        UPDATE collection
        SET
            [Journal] = COALESCE(NULLIF('{item.get("journal", "").replace("'", "''")}', ''), [Journal]),
            [Title] = COALESCE(NULLIF('{item.get("title", "").replace("'", "''")}', ''), [Title]),
            [Year] = COALESCE(NULLIF({year_value}, NULL), [Year]),
            [Abstract] = COALESCE(NULLIF('{item.get("abstract", "").replace("'", "''")}', ''), [Abstract]),
            [PrincipalInvestigator] = COALESCE(NULLIF('{str(item.get("correspondingAuthor", "")).replace("'", "''")}', ''), [PrincipalInvestigator]),
            [PIDepartment] = COALESCE(NULLIF('{item.get("pidDepartment", "").replace("'", "''")}', ''), [PIDepartment]),
            [PIRemarks] = COALESCE(NULLIF('{item.get("piRemarks", "").replace("'", "''")}', ''), [PIRemarks]),
            [DataSource] = COALESCE(NULLIF('{item.get("extractedData", {}).get("dataSource", "").replace("'", "''")}', ''), [DataSource]),
            [Population] = COALESCE(NULLIF('{item.get("extractedData", {}).get("population", "").replace("'", "''")}', ''), [Population]),
            [SampleSize] = COALESCE(NULLIF('{item.get("extractedData", {}).get("sampleSize", "").replace("'", "''")}', ''), [SampleSize]),
            [Remark] = COALESCE(NULLIF('{item.get("remark", "").replace("'", "''")}', ''), [Remark]),
            [DOI] = COALESCE(NULLIF('{str(item.get("doi", "")).replace("'", "''")}', ''), [DOI]),
            [Authors] = COALESCE(NULLIF('{', '.join(item.get("authors", [])).replace("'", "''")}', ''), [Authors]),
            [Status] = COALESCE(NULLIF('{item.get("status", "").replace("'", "''")}', ''), [Status]),
            [LastModifyDt] = '{current_timestamp}',
            [CreatedBy] = 'automated_script'
        WHERE [Id] = {id_value};
        """
        
        # Handle year_value being NULL
        if year_value == "NULL":
            sql = sql.replace(f"[Year] = COALESCE(NULLIF({year_value}, NULL), [Year])", "[Year] = [Year]")

        sql_statements.append(sql)

# Combine all SQL statements into a single string
final_sql_script = "\n".join(sql_statements)

# Output the SQL script to a file
with open('update_script.sql', 'w', encoding='utf-8') as output_file:
    output_file.write(final_sql_script)

print("SQL update script generated successfully.")