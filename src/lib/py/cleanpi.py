import pandas as pd

# Load the Excel file
file_path = 'Updated_Revised_master_data_Mar 27_v1.xlsx'
df = pd.read_excel(file_path)

# Function to clean the PrincipalInvestigator column
def clean_investigator_name(name):
    # Remove periods and dashes, then strip leading/trailing whitespace
    cleaned_name = name.replace('.', '').replace('-', '').strip()
    # Remove titles such as "Prof", "Dr", etc.
    titles = ['Prof', 'Dr', 'Mr', 'Mrs', 'Ms']
    for title in titles:
        cleaned_name = cleaned_name.replace(title, '').strip()
    # Remove any extra spaces
    return ' '.join(cleaned_name.split())

# Apply the cleaning function to the PrincipalInvestigator column
df['PrincipalInvestigator'] = df['PrincipalInvestigator'].apply(clean_investigator_name)

# Save the modified DataFrame to a new Excel file
output_file_path = 'Cleaned_PrincipalInvestigator_Data.xlsx'
df.to_excel(output_file_path, index=False)

print(f"Cleaned data has been saved to {output_file_path}")