import pandas as pd

# Load the Excel file
file_path = 'Updated_Revised_master_data_Mar 27_v4.xlsx'
df = pd.read_excel(file_path)

<<<<<<< HEAD
# Function to capitalize only the first character
def capitalize_first_letter(s):
    if isinstance(s, str) and s:
        return s[0].upper() + s[1:]
    return s

# Apply the function to all columns except 'PrincipalInvestigator'
columns_to_modify = [col for col in df.columns if col != 'PrincipalInvestigator']
df[columns_to_modify] = df[columns_to_modify].applymap(capitalize_first_letter)
=======
# Capitalize the first letter of each word in all columns except 'PrincipalInvestigator'
for column in df.columns:
    if column != 'PrincipalInvestigator':
        df[column] = df[column].apply(lambda x: x.title() if isinstance(x, str) else x)
>>>>>>> 481ab3566c3a5526363d60a9357e9f4766aafdb5

# Save the modified DataFrame to a new Excel file
output_file_path = 'Updated_Revised_master_data_Mar 28_v5.xlsx'
df.to_excel(output_file_path, index=False)

print(f"Data has been processed and saved to {output_file_path}")