import pandas as pd

# Load the Excel file
file_path = 'Updated_Revised_master_data_Mar 27_v4.xlsx'
df = pd.read_excel(file_path)

# Capitalize the first letter of each word in all columns except 'PrincipalInvestigator'
for column in df.columns:
    if column != 'PrincipalInvestigator':
        df[column] = df[column].apply(lambda x: x.title() if isinstance(x, str) else x)

# Save the modified DataFrame to a new Excel file
output_file_path = 'Updated_Revised_master_data_Mar 28_v5.xlsx'
df.to_excel(output_file_path, index=False)

print(f"Data has been processed and saved to {output_file_path}")