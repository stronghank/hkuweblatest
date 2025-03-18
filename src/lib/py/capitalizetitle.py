import pandas as pd

# Load the Excel file
file_name = 'Revised master data.xlsx'

# Read the Excel file
df = pd.read_excel(file_name)

# Check if 'Title' column exists
if 'Title' in df.columns:
    # Force the first letter of each title to be uppercase
    df['Title'] = df['Title'].str.capitalize()
else:
    print("Column 'Title' does not exist in the file.")

# Save the modified DataFrame back to Excel
df.to_excel(file_name, index=False)

print("Updated the 'Title' column in the Excel file.")