import pandas as pd
from datetime import datetime

# Load the CSV file
df = pd.read_csv('pi_to_scholars_matches_V2.csv')

# Generate SQL INSERT statements and save to file, ignoring rows without link
with open('scholar_inserts.sql', 'w') as f:
    f.write(f"-- Generated SQL INSERT statements for scholar table\n")
    f.write(f"-- Generated on: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n")
    for index, row in df.iterrows():
        name = row['Matched Scholar Full Name']
        short_name = row['PI Short Name']
        link = row['Matched Scholar URL']
        if pd.notna(link):  # Check if link is not NaN
            f.write(f"INSERT INTO scholar (Name, ShortName, Link) VALUES (N'{name}', N'{short_name}', N'{link}');\n")