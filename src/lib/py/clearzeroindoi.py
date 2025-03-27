import pandas as pd
import numpy as np

# Load the Excel file
file_path = 'Updated_Revised_master_data_Mar 27_v3.xlsx'
df = pd.read_excel(file_path)

# Replace zeros in the DOI column with NaN
df['DOI'] = df['DOI'].replace(0, np.nan)

# Save the modified DataFrame to a new Excel file
output_file_path = 'Updated_Revised_master_data_Mar 27_v4.xlsx'
df.to_excel(output_file_path, index=False)

print(f"Updated data has been saved to {output_file_path}")