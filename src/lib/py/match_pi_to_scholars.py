import pandas as pd
import re
import csv
from fuzzywuzzy import fuzz
import datetime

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

            # Get all initials from first name
            first_name_parts = first_name.split()
            if first_name_parts:
                # Get first initial
                first_initial = first_name_parts[0][0] if first_name_parts[0] else ''
                # Get all initials
                all_initials = ''.join([word[0] for word in first_name_parts if word])
                
                if all_initials:
                    # Add form with all initials
                    normalized_forms.append(f"{all_initials} {last_name}")  # e.g., "EWY Chan"
                    
                    # Add form with first two initials if there are at least two
                    if len(all_initials) >= 2:
                        normalized_forms.append(f"{all_initials[:2]} {last_name}")  # e.g., "EW Chan"
                    
                    # Add form with first initial only
                    normalized_forms.append(f"{first_initial} {last_name}")  # e.g., "E Chan"
                    
                    # Add forms with last name parts
                    last_name_parts = last_name.split()
                    if len(last_name_parts) > 1:
                        # Full initials with last part
                        normalized_forms.append(f"{all_initials} {last_name_parts[-1]}")  # e.g., "EWY Yin"
                        # Two initials with last part
                        if len(all_initials) >= 2:
                            normalized_forms.append(f"{all_initials[:2]} {last_name_parts[-1]}")  # e.g., "EW Yin"
                        # Single initial with last part
                        normalized_forms.append(f"{first_initial} {last_name_parts[-1]}")  # e.g., "E Yin"

    else:
        # Handle 'Initials Lastname' or 'Lastname, Initials' from PI list
        parts = name.split(',')
        if len(parts) > 1:
            # Assuming 'Lastname, Initials'
            last_name = parts[0].strip()
            first_part = parts[1].strip()

            if not last_name:
                return []

            # Try to extract initials if the second part looks like initials
            if re.fullmatch(r'[A-Z]+', first_part):  # Check if it's all capital letters
                normalized_forms.append(f"{first_part} {last_name}")  # e.g., "EWY Chan" or "EW Chan"
                # Also add two-initial form if there are more than two initials
                if len(first_part) > 2:
                    normalized_forms.append(f"{first_part[:2]} {last_name}")  # e.g., "EW Chan" from "EWY"
                # Also add single initial form
                normalized_forms.append(f"{first_part[0]} {last_name}")  # e.g., "E Chan"

        else:
            # Assuming 'Initials Lastname'
            name_parts = name.split()
            if len(name_parts) > 1:
                initials_part = name_parts[0].strip()
                last_name = " ".join(name_parts[1:]).strip()

                if not last_name:
                    return []

                if re.fullmatch(r'[A-Z]+', initials_part):  # Check if it's all capital letters
                    normalized_forms.append(f"{initials_part} {last_name}")  # e.g., "EWY Chan" or "EW Chan"
                    # Also add two-initial form if there are more than two initials
                    if len(initials_part) > 2:
                        normalized_forms.append(f"{initials_part[:2]} {last_name}")  # e.g., "EW Chan" from "EWY"
                    # Also add single initial form
                    normalized_forms.append(f"{initials_part[0]} {last_name}")  # e.g., "E Chan"

    # Return unique non-empty forms, ensure they are strings
    return list(set([str(form) for form in normalized_forms if form]))

def split_pi_names(pi_string):
    """Splits concatenated PI names by semicolon and cleans them."""
    if pd.isna(pi_string) or not isinstance(pi_string, str):
        return []
    return [name.strip() for name in str(pi_string).split(';') if name.strip()]

def read_csv_flexible(file_path, expected_fields=None, has_header=True):
    """Reads a CSV file line by line, trying different encodings and handling potential errors.\n       Returns a list of dictionaries if has_header is False and expected_fields are provided,\n       otherwise returns a DataFrame."""
    data = []
    encodings = ['utf-8', 'latin1', 'cp1252', 'gbk']
    header = []

    for encoding in encodings:
        try:
            with open(file_path, 'r', encoding=encoding, newline='') as f:
                reader = csv.reader(f)
                
                if has_header:
                    try:
                        header = next(reader)
                        print(f"Skipping header in {file_path} with {encoding}")
                        # If expected fields are provided, use them instead of the file header
                        if expected_fields and len(header) == len(expected_fields) and all(h in header for h in expected_fields):
                             header_to_use = expected_fields
                        elif expected_fields and len(header) == len(expected_fields): # Use expected fields if counts match even if names don't exactly
                             header_to_use = expected_fields
                        else:
                             header_to_use = header # Fallback to file header

                    except StopIteration:
                        pass # File is empty, header remains empty
                elif expected_fields: # No header but expected fields, first row is data
                     header_to_use = expected_fields
                else:
                    header_to_use = [] # No header and no expected fields

                for row in reader:
                    # Simple check for empty rows and column count consistency if header_to_use is set
                    if any(field.strip() for field in row) and (not header_to_use or len(row) == len(header_to_use)):
                         data.append(row)
                    elif any(field.strip() for field in row): # Allow rows with different column counts if no specific header is used
                         print(f"Warning: Skipping row with inconsistent column count in {file_path}: {row}")


            print(f"Successfully read {file_path} with {encoding} encoding")
            
            # Convert to DataFrame for easier processing later, using the determined header
            if data:
                 return pd.DataFrame(data, columns=header_to_use)
            elif has_header and header_to_use: # Return empty DataFrame with columns if only header was present
                 return pd.DataFrame(columns=header_to_use)
            else:
                # File was empty or only contained header without discernible columns
                return pd.DataFrame()

        except UnicodeDecodeError:
            continue
        except Exception as e:
            print(f"Error reading or processing {file_path} with {encoding} encoding: {str(e)}")
            continue

    raise Exception(f"Could not read {file_path} with any of the attempted encodings or expected format")

def generate_sql_inserts(matched_results):
    """Generate SQL INSERT statements for the scholar table."""
    sql_statements = []
    
    # Add a comment header
    sql_statements.append("-- Generated SQL INSERT statements for scholar table")
    sql_statements.append("-- Generated on: " + datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"))
    sql_statements.append("")
    
    for result in matched_results:
        # Escape single quotes in strings
        full_name = result['Matched Scholar Full Name'].replace("'", "''")
        short_name = result['PI Short Name'].replace("'", "''")
        link = result['Matched Scholar URL'].replace("'", "''")
        
        # Create INSERT statement
        sql = f"INSERT INTO scholar (Name, ShortName, Link) VALUES (N'{full_name}', N'{short_name}', N'{link}');"
        sql_statements.append(sql)
    
    return "\n".join(sql_statements)

def main():
    # Read the scholars CSV file flexibly, assuming header and 3 columns
    scholars_df = read_csv_flexible('src/lib/py/scholars.csv', expected_fields=['Full Name', 'Department', 'URL'], has_header=True)
    
    # Check if scholars_df was read correctly and has required columns
    if scholars_df is None or scholars_df.empty or 'Full Name' not in scholars_df.columns or 'Department' not in scholars_df.columns:
         raise Exception("Could not read scholars.csv correctly or it is empty/missing required columns.")

    print(f"Read scholars.csv with {len(scholars_df)} rows and {len(scholars_df.columns)} columns.")
    # print("Scholars columns:", scholars_df.columns.tolist()) # Uncomment for debugging
    # print("Sample Scholars data:\n", scholars_df.head()) # Uncomment for debugging

    # Create a list of scholar entries for easier matching
    scholar_list = []
    for idx, row in scholars_df.iterrows():
         full_name = str(row['Full Name']).strip()
         department = str(row['Department']).strip()
         if full_name and department:
              scholar_list.append({'full_name': full_name, 'department': department, 'url': str(row['URL']).strip()})

    print(f"Prepared {len(scholar_list)} scholar entries for matching.")


    # Read the Expanded PI List CSV file flexibly, expecting header and specific columns
    expanded_pi_list_file = 'src/lib/py/Expanded_PIList.csv'
    expanded_pi_df = read_csv_flexible(expanded_pi_list_file, expected_fields=['PrincipalInvestigator', 'PI Department'], has_header=True)

    # Check if expanded_pi_df was read correctly and has required columns
    if expanded_pi_df is None or expanded_pi_df.empty or 'PrincipalInvestigator' not in expanded_pi_df.columns or 'PI Department' not in expanded_pi_df.columns:
        raise Exception(f"Could not read {expanded_pi_list_file} correctly, it is empty/missing required columns.")

    # Remove duplicate PI entries based on 'PrincipalInvestigator' column to ensure uniqueness
    unique_pi_df = expanded_pi_df.drop_duplicates(subset=['PrincipalInvestigator']).copy()
    print(f"Reduced PI list to {len(unique_pi_df)} unique entries.")

    # Create a list of unique PI names and departments for matching
    pi_list = []
    for idx, row in unique_pi_df.iterrows():
         pi_name = str(row['PrincipalInvestigator']).strip()
         pi_department = str(row['PI Department']).strip()
         if pi_name and pi_department:
              pi_list.append({'name': pi_name, 'department': pi_department})

    print(f"Prepared {len(pi_list)} unique PI entries for matching.")

    # List to store the final matches (PI Short Name, Matched Scholar Full Name, Matched Scholar URL)
    matched_results = []

    # Match each unique PI with the most likely scholar using fuzzy matching and department
    matched_count = 0
    match_threshold = 85  # Increased threshold for more precise matching

    for pi_entry in pi_list:
        pi_short_name = pi_entry['name']
        pi_department = pi_entry['department']

        best_match_scholar_name = ''
        best_score = -1
        best_match_scholar_url = ''

        normalized_pi_names = normalize_name(pi_short_name, is_scholar=False)

        for norm_pi in normalized_pi_names:
            if not norm_pi:
                continue

            for scholar_entry in scholar_list:
                scholar_full_name = scholar_entry['full_name']
                scholar_department = scholar_entry['department']
                scholar_url = scholar_entry['url']

                # Skip if departments don't match at all
                if pi_department and scholar_department and pi_department.lower() != scholar_department.lower():
                    continue

                normalized_scholar_names = normalize_name(scholar_full_name, is_scholar=True)

                for norm_scholar in normalized_scholar_names:
                    if not norm_scholar:
                        continue

                    # Calculate base fuzzy ratio
                    base_score = fuzz.ratio(norm_pi.lower(), norm_scholar.lower())
                    
                    # Calculate token sort ratio for better handling of word order
                    token_sort_score = fuzz.token_sort_ratio(norm_pi.lower(), norm_scholar.lower())
                    
                    # Use the higher of the two scores
                    score = max(base_score, token_sort_score)

                    # Boost score for exact initial matches
                    if norm_pi.split()[0] == norm_scholar.split()[0]:  # Same initials
                        score += 20
                    
                    # Boost score for exact last name matches
                    if norm_pi.split()[-1] == norm_scholar.split()[-1]:  # Same last name
                        score += 15

                    # Boost score for department match
                    if pi_department and scholar_department and pi_department.lower() == scholar_department.lower():
                        score += 25

                    # Update best match if current score is better
                    if score > best_score:
                        best_score = score
                        best_match_scholar_name = scholar_full_name
                        best_match_scholar_url = scholar_url

        # Only include matches that meet the higher threshold
        if best_score >= match_threshold:
            matched_results.append({
                'PI Short Name': pi_short_name,
                'Matched Scholar Full Name': best_match_scholar_name,
                'Matched Scholar URL': best_match_scholar_url,
                'Match Score': best_score  # Added for transparency
            })
            matched_count += 1

    print(f"Matching complete. Found {matched_count} PI to Scholar matches (above threshold {match_threshold}).")

    # Save the results to a new CSV
    output_filename = 'src/lib/py/pi_to_scholars_matches.csv'
    matched_df = pd.DataFrame(matched_results)
    matched_df.to_csv(output_filename, index=False, encoding='utf-8')
    print(f"Results saved to {output_filename}")

    # Generate and save SQL statements
    sql_statements = generate_sql_inserts(matched_results)
    sql_filename = 'src/lib/py/scholar_inserts.sql'
    with open(sql_filename, 'w', encoding='utf-8') as f:
        f.write(sql_statements)
    print(f"SQL INSERT statements saved to {sql_filename}")

if __name__ == "__main__":
    main()