import pandas as pd
import re
import csv
from fuzzywuzzy import fuzz

def normalize_name(name, is_scholar=True):
    """Normalizes names for matching. Handles 'Lastname, Firstname' (scholars) and 'Initials Lastname' or 'Lastname, Initials' (PIs)."""
    name = name.strip('"').strip()
    if not name:
        return []

    normalized_forms = []

    if is_scholar:
        # Handle 'Lastname, First Name Middle Name' format
        parts = name.split(',')
        if len(parts) > 1:
            last_name = parts[0].strip()
            first_name = parts[1].strip()

            if not last_name:
                return []

            initials = ''.join([word[0] for word in first_name.split() if word])

            if initials:
                normalized_forms.append(f"{initials} {last_name}") # e.g., "EW Chan"
                # Add single initial form if initials has more than one initial
                if len(initials) > 1:
                     normalized_forms.append(f"{initials[0]} {last_name}") # e.g., "E Chan"

            # Also add just the last name as a fallback, but this can lead to false positives
            # normalized_forms.append(last_name)

    else:
        # Handle 'Initials Lastname' or 'Lastname, Initials' from PI list
        parts = name.split(',')
        if len(parts) > 1:
             # Assuming 'Lastname, Initials'
            last_name = parts[0].strip()
            first_part = parts[1].strip() # Should contain initials or part of first name

            if not last_name:
                return []
                
            # Try to extract initials if the second part looks like initials
            if re.fullmatch(r'[A-Z]+', first_part): # Check if it's all capital letters
                 normalized_forms.append(f"{first_part} {last_name}") # e.g., "EW Chan"

            # As a fallback, try reversing and normalizing as if it were scholar format
            # This helps with inconsistent formatting in PI list
            reversed_name = f"{first_part} {last_name}"
            normalized_forms.extend(normalize_name(reversed_name, is_scholar=True))

        else:
            # Assuming 'Initials Lastname'
            name_parts = name.split()
            if len(name_parts) > 1:
                initials_part = name_parts[0].strip()
                last_name = " ".join(name_parts[1:]).strip()

                if not last_name:
                     return []
                     
                if re.fullmatch(r'[A-Z]+', initials_part): # Check if it's all capital letters
                    normalized_forms.append(f"{initials_part} {last_name}") # e.g., "MG Irwin"

                # As a fallback, just the name as is if it doesn't fit the pattern
                # normalized_forms.append(name)
            else:
                 # Single name case (less likely for matching initials)
                 normalized_forms.append(name)

    # Return unique non-empty forms, ensure they are strings
    return list(set([str(form) for form in normalized_forms if form]))

def split_pi_names(pi_string):
    """Splits concatenated PI names by semicolon and cleans them."""
    if pd.isna(pi_string) or not isinstance(pi_string, str):
        return []
    return [name.strip() for name in str(pi_string).split(';') if name.strip()]

def read_csv_flexible(file_path, expected_fields=None):
    """Reads a CSV file line by line, trying different encodings and handling potential errors."""
    data = []
    encodings = ['utf-8', 'latin1', 'cp1252', 'gbk']

    for encoding in encodings:
        try:
            with open(file_path, 'r', encoding=encoding, newline='') as f:
                reader = csv.reader(f)
                # Optionally skip a header row if expected_fields is None or a list of names
                try:
                    first_row = next(reader)
                    if isinstance(expected_fields, list) and len(first_row) == len(expected_fields) and all(header in first_row for header in expected_fields):
                         print(f"Skipping header in {file_path} with {encoding}")
                         pass # Skip header
                    else:
                        data.append(first_row)
                except StopIteration:
                    pass # File is empty

                for row in reader:
                    # Simple check for empty rows
                    if any(field.strip() for field in row):
                         data.append(row)

            print(f"Successfully read {file_path} with {encoding} encoding")
            # Convert to DataFrame for easier processing later
            if expected_fields and len(data) > 0:
                 # Check if the number of columns in data matches the expected fields
                 if len(data[0]) == len(expected_fields):
                     # If we have a header row in data, use it and remove it from data
                     if isinstance(expected_fields, list) and len(data[0]) == len(expected_fields) and all(header in data[0] for header in expected_fields):
                         header = data.pop(0)
                         return pd.DataFrame(data, columns=header)
                     else:
                         return pd.DataFrame(data, columns=expected_fields)
                 else:
                     print(f"Warning: Number of columns in {file_path} ({len(data[0])}) does not match expected fields ({len(expected_fields)}) for {encoding}.")
                     # If column count doesn't match, return with inferred columns to avoid error
                     return pd.DataFrame(data)

            else:
                 # If no expected fields, return with inferred columns
                 return pd.DataFrame(data)

        except UnicodeDecodeError:
            continue
        except Exception as e:
            print(f"Error reading or processing {file_path} with {encoding} encoding: {str(e)}")
            continue

    raise Exception(f"Could not read {file_path} with any of the attempted encodings or expected format")

def main():
    # Read the scholars CSV file flexibly, expecting 3 columns
    scholars_df = read_csv_flexible('src/lib/py/scholars.csv', expected_fields=['Full Name', 'Department', 'URL'])
    
    # Check if scholars_df was read correctly
    if scholars_df is None or scholars_df.empty:
         raise Exception("Could not read scholars.csv or it is empty.")
    
    print(f"Read scholars.csv with {len(scholars_df)} rows and {len(scholars_df.columns)} columns.")
    # print("Scholars columns:", scholars_df.columns.tolist()) # Uncomment for debugging
    # print("Sample Scholars data:\n", scholars_df.head()) # Uncomment for debugging


    # Read the Expanded PI List CSV file using pandas
    expanded_pi_list_file = 'src/lib/py/Expanded_PIList.csv'
    expanded_pi_df = None
    encodings = ['utf-8', 'latin1', 'cp1252', 'gbk']

    for encoding in encodings:
        try:
            # Read the entire CSV, assuming header is present
            temp_df = pd.read_csv(expanded_pi_list_file, encoding=encoding, header=0)
            expanded_pi_df = temp_df
            print(f"Successfully read {expanded_pi_list_file} with {encoding} encoding")
            break
        except (UnicodeDecodeError, KeyError, pd.errors.ParserError) as e:
            print(f"Error with {encoding} encoding or parsing {expanded_pi_list_file}: {str(e)}")
            continue
        except Exception as e:
            print(f"An unexpected error occurred with {encoding} encoding on {expanded_pi_list_file}: {str(e)}")
            continue

    # Check if expanded_pi_df was read correctly and has required columns
    if expanded_pi_df is None or expanded_pi_df.empty or 'PrincipalInvestigator' not in expanded_pi_df.columns or 'PI Department' not in expanded_pi_df.columns:
        raise Exception(f"Could not read {expanded_pi_list_file}, it is empty/missing columns, or could not find 'PrincipalInvestigator' or 'PI Department' columns")

    # Remove duplicate PI entries based on 'PrincipalInvestigator' column
    unique_pi_df = expanded_pi_df.drop_duplicates(subset=['PrincipalInvestigator']).copy()
    print(f"Reduced PI list to {len(unique_pi_df)} unique entries.")

    # Create a list of unique PI names and departments for easier fuzzy matching
    pi_list = []
    for idx, row in unique_pi_df.iterrows():
         pi_name = str(row['PrincipalInvestigator']).strip()
         pi_department = str(row['PI Department']).strip()
         if pi_name:
              pi_list.append({'name': pi_name, 'department': pi_department})

    print(f"Prepared {len(pi_list)} unique PI entries for matching.")

    # Create a new column for PI data
    scholars_df['Matched PI Short Name'] = ''

    # Match scholars with PI data using fuzzy matching and department
    matched_count = 0
    for idx, row in scholars_df.iterrows():
        # Ensure the required columns exist
        if 'Full Name' not in row or 'Department' not in row:
            print(f"Skipping row {idx} as required columns are missing.")
            continue

        scholar_full_name = str(row['Full Name']).strip()
        scholar_department = str(row['Department']).strip()

        if not scholar_full_name:
             continue # Skip if scholar name is empty

        best_match_pi_name = ''
        best_score = -1
        best_match_department = '' # Keep track of department for scoring

        normalized_scholar_names = normalize_name(scholar_full_name, is_scholar=True)

        for norm_scholar in normalized_scholar_names:
             if not norm_scholar: # Skip empty normalized scholar names
                 continue

             for pi_entry in pi_list:
                  pi_original_name = pi_entry['name']
                  pi_department = pi_entry['department']
                  
                  # Normalize PI name for comparison
                  normalized_pi_names = normalize_name(pi_original_name, is_scholar=False)

                  for norm_pi in normalized_pi_names:
                       if not norm_pi: # Skip empty normalized PI names
                            continue
                            
                       # Calculate fuzzy ratio
                       score = fuzz.ratio(norm_scholar.lower(), norm_pi.lower())

                       # Adjust score based on department match
                       department_score_boost = 0
                       if scholar_department and pi_department and scholar_department == pi_department:
                           department_score_boost = 30 # Give a significant boost for department match

                       total_score = score + department_score_boost

                       # Update best match if current score is better
                       if total_score > best_score:
                            best_score = total_score
                            best_match_pi_name = pi_original_name
                            best_match_department = pi_department # Update department for tracking

        # Assign the best found match if a reasonable score was achieved
        # Setting a threshold helps avoid clearly incorrect matches.
        # A score of 70+ is a common threshold for decent matches.
        match_threshold = 70 # You can adjust this threshold
        if best_score >= match_threshold:
             scholars_df.at[idx, 'Matched PI Short Name'] = best_match_pi_name
             matched_count += 1
        # Optional: Handle cases where no match is found above the threshold, e.g., leave column empty
        # else:
        #     scholars_df.at[idx, 'Matched PI Short Name'] = 'No Match'

    print(f"Matching complete. Found {matched_count} matches (above threshold {match_threshold}).")

    # Save the updated CSV
    output_filename = 'src/lib/py/scholars_with_matched_pi.csv'
    scholars_df.to_csv(output_filename, index=False, encoding='utf-8')
    print(f"Results saved to {output_filename}")

if __name__ == "__main__":
    main() 