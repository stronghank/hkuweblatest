import pandas as pd
from fuzzywuzzy import process
import re

# Load the Excel files
master_data = pd.read_excel('Revised master data.xlsx')
articles_data = pd.read_excel('articles.xlsx')

# Function to extract the first 4-digit year from a string
def extract_year(year_str):
    match = re.search(r'\b(\d{4})\b', str(year_str))
    return match.group(1) if match else None

# Function for fuzzy matching of titles
def fuzzy_match_title(title, choices):
    match, _ = process.extractOne(title, choices)
    return match

# Ensure Year is extracted from the articles_data
if 'Year' in articles_data.columns:
    articles_data['Year'] = articles_data['Year'].astype(str).apply(extract_year)

# Create a mapping for the titles
master_titles = master_data['Title'].tolist()
articles_data['FuzzyTitle'] = articles_data['Title'].apply(lambda x: fuzzy_match_title(x, master_titles))

# Extract year from the master data for merging
master_data['Year'] = master_data['Year'].astype(str).apply(extract_year)

# Merge the data based on FuzzyTitle and Year
merged_data = pd.merge(
    master_data,
    articles_data[['FuzzyTitle', 'Year', 'DataSource', 'Population', 'SampleSize', 'DOI']],
    left_on=['Title', 'Year'],
    right_on=['FuzzyTitle', 'Year'],
    how='left',
    suffixes=('', '_articles')
)

# Replace the values in the master data with those from articles_data
for col in ['DataSource', 'Population', 'SampleSize', 'DOI']:
    merged_data[col] = merged_data[col + '_articles'].combine_first(merged_data[col])

# Drop the auxiliary columns
merged_data.drop(columns=['FuzzyTitle'] + [col + '_articles' for col in ['DataSource', 'Population', 'SampleSize', 'DOI']], inplace=True)

# Save the updated master data back to an Excel file
merged_data.to_excel('Updated_Revised_master_data.xlsx', index=False)

print("Data merged and saved to 'Updated_Revised_master_data.xlsx'")