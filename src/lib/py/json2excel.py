import json
import pandas as pd

# Read the JSON file with specified encoding
with open('combined.json', 'r', encoding='utf-8') as file:
    articles = json.load(file)

# Prepare data for DataFrame, filtering by status
data = []
for article in articles:
    if article.get('status') == 'success':  # Only process articles with status = success
        row = {
            'Journal': article.get('journal', 'N/A'),
            'Title': article.get('title', 'N/A'),
            'Year': article.get('publicationDate', 'N/A')[:4],  # Keep only the first 4 digits
            'DataSource': article.get('extractedData', {}).get('dataSource', 'N/A'),
            'Population': article.get('extractedData', {}).get('population', 'N/A'),
            'SampleSize': article.get('extractedData', {}).get('sampleSize', 'N/A'),
            'DOI': article.get('doi', 'N/A')
        }
        data.append(row)

# Create DataFrame
df = pd.DataFrame(data)

# Write to Excel
df.to_excel('articles.xlsx', index=False)