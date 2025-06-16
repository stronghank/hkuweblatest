import pandas as pd
import re
import csv
from rapidfuzz import process, fuzz
import datetime
import logging

# Set up logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')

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

            # Split last name for cases like "Chan Yin"
            last_name_parts = last_name.split()
            last_name_simple = last_name_parts[-1] if last_name_parts else last_name

            # Get all initials from first name
            first_name_parts = first_name.split()
            if first_name_parts:
                # Get first initial
                first_initial = first_name_parts[0][0] if first_name_parts[0] else ''
                # Get all initials
                all_initials = ''.join([word[0] for word in first_name_parts if word])

                if all_initials:
                    # Add forms: full initials, two initials, single initial
                    normalized_forms.append(f"{all_initials} {last_name}")  # e.g., "WCS Lau"
                    if len(all_initials) >= 2:
                        normalized_forms.append(f"{all_initials[:2]} {last_name}")  # e.g., "WC Lau"
                    normalized_forms.append(f"{first_initial} {last_name}")  # e.g., "W Lau"
                    # Add with simple last name
                    normalized_forms.append(f"{all_initials} {last_name_simple}")  # e.g., "WCS Yin"
                    if len(all_initials) >= 2:
                        normalized_forms.append(f"{all_initials[:2]} {last_name_simple}")  # e.g., "WC Yin"
                    normalized_forms.append(f"{first_initial} {last_name_simple}")  # e.g., "W Yin"

    else:
        # Handle 'Initials Lastname' or 'Lastname, Initials' from PI list
        parts = name.split(',')
        if len(parts) > 1:
            # Assuming 'Lastname, Initials'
            last_name = parts[0].strip()
            first_part = parts[1].strip()

            if not last_name:
                return []

            last_name_simple = last_name.split()[-1] if last_name.split() else last_name
            if re.fullmatch(r'[A-Z]+', first_part):
                normalized_forms.append(f"{first_part} {last_name}")
                if len(first_part) > 2:
                    normalized_forms.append(f"{first_part[:2]} {last_name}")
                normalized_forms.append(f"{first_part[0]} {last_name}")
                # Add with simple last name
                normalized_forms.append(f"{first_part} {last_name_simple}")
                if len(first_part) > 2:
                    normalized_forms.append(f"{first_part[:2]} {last_name_simple}")
                normalized_forms.append(f"{first_part[0]} {last_name_simple}")

        else:
            # Assuming 'Initials Lastname'
            name_parts = name.split()
            if len(name_parts) > 1:
                initials_part = name_parts[0].strip()
                last_name = " ".join(name_parts[1:]).strip()
                last_name_simple = last_name.split()[-1] if last_name.split() else last_name

                if not last_name:
                    return []

                if re.fullmatch(r'[A-Z]+', initials_part):
                    normalized_forms.append(f"{initials_part} {last_name}")
                    if len(initials_part) > 2:
                        normalized_forms.append(f"{initials_part[:2]} {last_name}")
                    normalized_forms.append(f"{initials_part[0]} {last_name}")
                    # Add with simple last name
                    normalized_forms.append(f"{initials_part} {last_name_simple}")
                    if len(initials_part) > 2:
                        normalized_forms.append(f"{initials_part[:2]} {last_name_simple}")
                    normalized_forms.append(f"{initials_part[0]} {last_name_simple}")

    return list(set([str(form) for form in normalized_forms if form]))

def split_pi_names(pi_string):
    """Splits concatenated PI names by semicolon and cleans them."""
    if pd.isna(pi_string) or not isinstance(pi_string, str):
        return []
    return [name.strip() for name in str(pi_string).split(';') if name.strip()]

def read_csv_flexible(file_path, expected_fields=None, has_header=True):
    """Reads a CSV file line by line, trying different encodings and handling potential errors."""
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
                        logging.info(f"Skipping header in {file_path} with {encoding}")
                        header_to_use = expected_fields if expected_fields and len(header) == len(expected_fields) else header
                    except StopIteration:
                        header_to_use = expected_fields if expected_fields else []
                else:
                    header_to_use = expected_fields if expected_fields else []

                for row in reader:
                    if any(field.strip() for field in row):
                        if not header_to_use or len(row) == len(header_to_use):
                            data.append(row)
                        else:
                            logging.warning(f"Skipping row with inconsistent column count in {file_path}: {row}")

            logging.info(f"Successfully read {file_path} with {encoding} encoding")
            return pd.DataFrame(data, columns=header_to_use) if data else pd.DataFrame(columns=header_to_use)

        except UnicodeDecodeError:
            continue
        except Exception as e:
            logging.error(f"Error reading {file_path} with {encoding} encoding: {str(e)}")
            continue

    raise Exception(f"Could not read {file_path} with any of the attempted encodings")

def generate_sql_inserts(matched_results):
    """Generate SQL INSERT statements for the scholar table."""
    sql_statements = []
    sql_statements.append("-- Generated SQL INSERT statements for scholar table")
    sql_statements.append("-- Generated on: " + datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"))
    sql_statements.append("")

    for result in matched_results:
        full_name = result['Matched Scholar Full Name'].replace("'", "''") if result['Matched Scholar Full Name'] else ''
        short_name = result['PI Short Name'].replace("'", "''")
        link = result['Matched Scholar URL'].replace("'", "''") if result['Matched Scholar URL'] else ''
        sql = f"INSERT INTO scholar (Name, ShortName, Link) VALUES (N'{full_name}', N'{short_name}', N'{link}');"
        sql_statements.append(sql)

    return "\n".join(sql_statements)

def main():
    # Read scholars.csv
    scholars_df = read_csv_flexible('src/lib/py/scholars.csv', expected_fields=['Full Name', 'Department', 'URL'], has_header=True)
    
    if scholars_df is None or scholars_df.empty or 'Full Name' not in scholars_df.columns:
        raise Exception("Could not read scholars.csv correctly or it is empty/missing required columns.")

    logging.info(f"Read scholars.csv with {len(scholars_df)} rows and {len(scholars_df.columns)} columns.")

    # Prepare scholar entries
    scholar_list = []
    for idx, row in scholars_df.iterrows():
        full_name = str(row['Full Name']).strip()
        department = str(row['Department']).strip()
        if full_name and department:
            scholar_list.append({'full_name': full_name, 'department': department, 'url': str(row['URL']).strip()})

    logging.info(f"Prepared {len(scholar_list)} scholar entries for matching.")

    # Read Expanded_PIList.csv
    expanded_pi_list_file = 'src/lib/py/Expanded_PIList.csv'
    expanded_pi_df = read_csv_flexible(expanded_pi_list_file, expected_fields=['PrincipalInvestigator', 'PI Department'], has_header=True)

    if expanded_pi_df is None or expanded_pi_df.empty or 'PrincipalInvestigator' not in expanded_pi_df.columns:
        raise Exception(f"Could not read {expanded_pi_list_file} correctly or it is empty/missing required columns.")

    unique_pi_df = expanded_pi_df.drop_duplicates(subset=['PrincipalInvestigator']).copy()
    logging.info(f"Reduced PI list to {len(unique_pi_df)} unique entries.")

    # Prepare PI entries
    pi_list = []
    for idx, row in unique_pi_df.iterrows():
        pi_name = str(row['PrincipalInvestigator']).strip()
        pi_department = str(row['PI Department']).strip()
        if pi_name and pi_department:
            pi_list.append({'name': pi_name, 'department': pi_department})

    logging.info(f"Prepared {len(pi_list)} unique PI entries for matching.")

    # Match PIs to scholars
    matched_results = []
    match_threshold = 80  # Lowered slightly for better coverage
    unmatched_pis = []

    for pi_entry in pi_list:
        pi_short_name = pi_entry['name']
        pi_department = pi_entry['department']

        normalized_pi_names = normalize_name(pi_short_name, is_scholar=False)
        if not normalized_pi_names:
            unmatched_pis.append(pi_short_name)
            matched_results.append({
                'PI Short Name': pi_short_name,
                'Matched Scholar Full Name': '',
                'Matched Scholar URL': '',
                'Match Score': 0
            })
            continue

        # Prepare normalized scholar names for rapidfuzz
        scholar_normalized_map = []
        for scholar in scholar_list:
            for norm_scholar in normalize_name(scholar['full_name'], is_scholar=True):
                if norm_scholar:
                    scholar_normalized_map.append((norm_scholar, scholar))

        # Find best match using rapidfuzz
        best_score = -1
        best_match_scholar = None

        for norm_pi in normalized_pi_names:
            matches = process.extractOne(
                norm_pi.lower(),
                [s[0].lower() for s in scholar_normalized_map],
                scorer=fuzz.token_sort_ratio
            )
            if matches:
                match_name, score, index = matches
                scholar = scholar_normalized_map[index][1]
                if pi_department and scholar['department'] and pi_department.lower() == scholar['department'].lower():
                    score += 25
                if norm_pi.split()[-1].lower() == match_name.split()[-1].lower():
                    score += 15
                if score > best_score:
                    best_score = score
                    best_match_scholar = scholar

        # Store result
        if best_score >= match_threshold and best_match_scholar:
            matched_results.append({
                'PI Short Name': pi_short_name,
                'Matched Scholar Full Name': best_match_scholar['full_name'],
                'Matched Scholar URL': best_match_scholar['url'],
                'Match Score': best_score
            })
        else:
            unmatched_pis.append(pi_short_name)
            matched_results.append({
                'PI Short Name': pi_short_name,
                'Matched Scholar Full Name': '',
                'Matched Scholar URL': '',
                'Match Score': best_score if best_score > -1 else 0
            })

    logging.info(f"Matching complete. Found {len(matched_results) - len(unmatched_pis)} matches above threshold {match_threshold}. Unmatched PIs: {len(unmatched_pis)}")
    if unmatched_pis:
        logging.warning(f"Unmatched PI names: {', '.join(unmatched_pis)}")

    # Save results to CSV
    output_filename = 'src/lib/py/pi_to_scholars_matches.csv'
    matched_df = pd.DataFrame(matched_results)
    matched_df.to_csv(output_filename, index=False, encoding='utf-8')
    logging.info(f"Results saved to {output_filename}")

    # Generate and save SQL
    sql_filename = 'src/lib/py/scholar_inserts.sql'
    sql_statements = generate_sql_inserts(matched_results)
    with open(sql_filename, 'w', encoding='utf-8') as f:
        f.write(sql_statements)
    logging.info(f"SQL INSERT statements saved to {sql_filename}")

if __name__ == "__main__":
    main()