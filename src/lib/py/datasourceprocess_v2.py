import pandas as pd

# Load the Excel file
file_path = 'Updated_Revised_master_data_April_v2.xlsx'

# Read the sheets
sheet1 = pd.read_excel(file_path, sheet_name='Sheet1')
sheet3 = pd.read_excel(file_path, sheet_name='Sheet3')

# Clean column names by stripping whitespace
sheet1.columns = sheet1.columns.str.strip()
sheet3.columns = sheet3.columns.str.strip()

# Print exact column names for verification
print("Sheet1 columns:", sheet1.columns.tolist())
print("Sheet3 columns:", sheet3.columns.tolist())

# Map data based on DataSource
# Merging Sheet1 with Sheet3 based on DataSource
merged_data = sheet1.merge(sheet3[['DataSource', 'DataSourcenew', 'StudyTypenew']], 
                            left_on='DataSource', 
                            right_on='DataSource', 
                            how='left')

# Check the resulting merged data columns
print("Merged data columns:", merged_data.columns.tolist())

# Update Sheet1 DataSource and DataType based on the mapping from Sheet3
sheet1['DataSource'] = merged_data['DataSourcenew']
sheet1['Data Type'] = merged_data['StudyTypenew']

# Save the updated Sheet1 back to the Excel file
with pd.ExcelWriter(file_path, engine='openpyxl', mode='a', if_sheet_exists='replace') as writer:
    sheet1.to_excel(writer, sheet_name='Sheet1', index=False)

print("Sheet1 has been updated with new DataSource and Data Type.")