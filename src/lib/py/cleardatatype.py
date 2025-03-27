import pandas as pd

# Load the Excel file
file_path = 'Updated_Revised_master_data_Mar 27_v2.xlsx'
df = pd.read_excel(file_path)

# Ensure 'Data Type' column is of type object to avoid dtype issues
df['Data Type'] = df['Data Type'].astype(object)

# Keywords for copying and filling
data_source_keywords = [
    'clinical trial', 
    'clinical trial protocol', 
    'retrospective study', 
    'prospective study', 
    'meta analyses'
]

# Function to check if a value matches any of the keywords
def matches_keywords(value, keywords):
    return any(keyword.lower() in value.lower() for keyword in keywords)

# Copy keywords from DataSource to Data Type if it matches the keywords
for index, row in df.iterrows():
    if matches_keywords(str(row['DataSource']), data_source_keywords):
        # Find the matching keyword and assign it to Data Type
        for keyword in data_source_keywords:
            if keyword.lower() in str(row['DataSource']).lower():
                # Capitalize the first letter of the keyword
                df.at[index, 'Data Type'] = keyword.capitalize()
                break  # Exit the loop once a match is found

# Fill missing Data Type values based on Title
for index, row in df.iterrows():
    if pd.isna(row['Data Type']) and matches_keywords(str(row['Title']), data_source_keywords):
        # Find the matching keyword and assign it to Data Type
        for keyword in data_source_keywords:
            if keyword.lower() in row['Title'].lower():
                # Capitalize the first letter of the keyword
                df.at[index, 'Data Type'] = keyword.capitalize()
                break  # Exit the loop once a match is found

# Reorder columns if needed (for example, moving "Data Type" next to "DataSource")
columns_order = ['DataSource', 'Data Type'] + [col for col in df.columns if col not in ['DataSource', 'Data Type']]
df = df[columns_order]

# Save the modified DataFrame to a new Excel file
output_file_path = 'Updated_Data_Type_Data.xlsx'
df.to_excel(output_file_path, index=False)

print(f"Updated data has been saved to {output_file_path}")