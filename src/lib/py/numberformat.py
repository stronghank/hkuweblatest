import pandas as pd
import re

# Load the Excel file
file_path = 'UUpdated_Revised_master_data_Mar 28_v8.xlsx'
df = pd.read_excel(file_path)

# Function to remove commas from numbers in the SampleSize column
def remove_commas(s):
    if isinstance(s, str):
        # Find and replace commas only in the numeric part of the string
        return re.sub(r'(\d{1,3}(?:,\d{3})*)', lambda x: x.group(0).replace(',', ''), s)
    return s

# Update the SampleSize column, ensuring we only remove commas from valid number strings
df['SampleSize'] = df['SampleSize'].apply(remove_commas)

# Save the modified DataFrame to a new Excel file
output_file_path = 'Updated_Revised_master_data_Mar 28_v9.xlsx'
df.to_excel(output_file_path, index=False)

print(f"Data has been processed and saved to {output_file_path}")