import pandas as pd

# Load the Excel file
file_path = 'Updated_Revised_master_data_April_v1.xlsx'

# Read the sheets
sheet1 = pd.read_excel(file_path, sheet_name='Sheet1')
sheet2 = pd.read_excel(file_path, sheet_name='Sheet2')

# Clean column names by stripping whitespace
sheet1.columns = sheet1.columns.str.strip()
sheet2.columns = sheet2.columns.str.strip()

# Print exact column names for verification
print("Sheet1 columns:", sheet1.columns.tolist())
print("Sheet2 columns:", sheet2.columns.tolist())

# Verify the presence of the 'DataSource' column
if 'DataSource' in sheet2.columns:
    print("'DataSource' exists in Sheet2.")
else:
    print("'DataSource' does NOT exist in Sheet2.")

# Merge based on the index column
merged_data = sheet1.merge(sheet2[['Index', 'DataSource']], on='Index', how='left', suffixes=('', '_y'))

# Check the resulting merged data columns
print("Merged data columns:", merged_data.columns.tolist())

# Update Sheet1 with DataSource from Sheet2
if 'DataSource_y' in merged_data.columns:
    # Update the DataSource in Sheet1
    sheet1['DataSource'] = merged_data['DataSource_y']
else:
    print("'DataSource_y' not found in merged data after merging.")

# Save the updated Sheet1 back to the Excel file
with pd.ExcelWriter(file_path, engine='openpyxl', mode='a', if_sheet_exists='replace') as writer:
    sheet1.to_excel(writer, sheet_name='Sheet1', index=False)

print("DataSource has been updated in Sheet1.")