import pandas as pd
import re
import csv

def normalize_name(name):
    # Remove quotes and strip whitespace
    name = name.strip('"').strip()
    # Return empty list for empty or whitespace-only names
    if not name:
        return []

    parts = name.split(',')
    if len(parts) > 1:
        # Get last name and first name
        last_name = parts[0].strip()
        first_name = parts[1].strip()

        # If last_name is empty after strip, return empty list
        if not last_name:
            return []

        # Get initials from first name
        initials = ''.join([word[0] for word in first_name.split() if word])

        normalized_forms = [
            f"{initials} {last_name}",  # e.g., "EW Chan"
        ]

        # Add single initial form if initials is not empty
        if initials:
             normalized_forms.append(f"{initials[0]} {last_name}") # e.g., "E Chan"

        # Add form for complex last names if last_name has multiple parts and initials are present
        last_name_parts = last_name.split()
        if len(last_name_parts) > 1 and initials:
             normalized_forms.append(f"{initials} {last_name_parts[-1]}") # e.g., "EW Yin"

        # Return unique non-empty forms
        return list(set([form for form in normalized_forms if form]))

    # If no comma, return the stripped name as the only form if not empty
    return [name] if name else []

def split_pi_names(pi_string):
    # Split by semicolon and clean up each name
    if pd.isna(pi_string):
        return []
    # Ensure the input is a string before splitting
    return [name.strip() for name in str(pi_string).split(';')]

def main():
    # Read the scholars CSV file
    scholars_df = pd.read_csv('src/lib/py/scholars.csv', header=None,
                            names=['Full Name', 'Chinese Name', 'Department', 'URL'],
                            encoding='utf-8')

    # Read the PI List CSV file with encoding detection and header
    pi_list_series = None
    encodings = ['utf-8', 'latin1', 'cp1252', 'gbk']

    for encoding in encodings:
        try:
            # Read only the 'PrincipalInvestigator' column, assuming header is present
            pi_list_df = pd.read_csv('src/lib/py/PI List.csv', encoding=encoding, header=0, usecols=['PrincipalInvestigator'])
            pi_list_series = pi_list_df['PrincipalInvestigator']
            print(f"Successfully read PI List.csv with {encoding} encoding")
            break
        except (UnicodeDecodeError, KeyError, pd.errors.ParserError) as e:
            print(f"Error with {encoding} encoding or parsing: {str(e)}")
            continue
        except Exception as e:
            print(f"An unexpected error occurred with {encoding} encoding: {str(e)}")
            continue

    if pi_list_series is None:
        raise Exception("Could not read PI List.csv with any of the attempted encodings or find 'PrincipalInvestigator' column")

    # Create a new column for PI data
    scholars_df['PI'] = ''

    # Create a mapping of normalized names to PI data
    pi_mapping = {}
    # Iterate over the values in the 'PrincipalInvestigator' column
    for pi_string in pi_list_series.dropna(): # Drop potential NaN values
        pi_names = split_pi_names(pi_string)
        for pi_name in pi_names:
            # Ensure pi_name is not empty before normalizing
            if pi_name:
                normalized_names = normalize_name(pi_name)
                for norm_name in normalized_names:
                    # Only add to mapping if the normalized name is not empty
                    if norm_name:
                         # Use the original pi_name for the mapping value
                         pi_mapping[norm_name] = pi_name

    # Match scholars with PI data
    for idx, row in scholars_df.iterrows():
        scholar_name = row['Full Name']
        normalized_scholar_names = normalize_name(scholar_name)

        # Try to find a match in the PI mapping
        for norm_scholar in normalized_scholar_names:
            # Ensure normalized_scholar is not empty before searching
            if norm_scholar:
                for pi_normalized, pi_name in pi_mapping.items():
                    # Use exact match or check for containment in either direction (for strings longer than 1 char)
                    if norm_scholar == pi_normalized or (len(norm_scholar) > 1 and norm_scholar in pi_normalized) or (len(pi_normalized) > 1 and pi_normalized in norm_scholar):
                        scholars_df.at[idx, 'PI'] = pi_name
                        break
                if scholars_df.at[idx, 'PI']:
                    break

    # Save the updated CSV
    scholars_df.to_csv('src/lib/py/scholars_with_pi.csv', index=False, encoding='utf-8')
    print("Processing complete. Results saved to scholars_with_pi.csv")

if __name__ == "__main__":
    main() 