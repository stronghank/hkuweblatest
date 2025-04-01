import pandas as pd

# Load the Excel file
file_path = 'Updated_Revised_master_data_Mar 28_v7.xlsx'  # Update with your actual file path
sheet1_df = pd.read_excel(file_path, sheet_name='Sheet1')
sheet2_df = pd.read_excel(file_path, sheet_name='Sheet2')

# Merge sheets on the index key
# Assuming 'Index' is the column name for the index key
merged_df = sheet1_df.merge(sheet2_df[['Index', 'Population', 'SampleSize']], on='Index', how='left', suffixes=('', '_sheet2'))

# Replace values in Population and SampleSize from sheet2 if they are not null or empty
merged_df['Population'] = merged_df['Population_sheet2'].combine_first(merged_df['Population'])
merged_df['SampleSize'] = merged_df['SampleSize_sheet2'].combine_first(merged_df['SampleSize'])

# Drop the temporary columns used for merging
merged_df.drop(columns=['Population_sheet2', 'SampleSize_sheet2'], inplace=True)

# Save the modified DataFrame back to a new Excel file
output_file_path = 'UUpdated_Revised_master_data_Mar 28_v8.xlsx'
merged_df.to_excel(output_file_path, index=False)

print(f"Data has been processed and saved to {output_file_path}")