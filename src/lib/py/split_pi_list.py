import pandas as pd
import re
import csv

def split_and_expand_pi_rows(df, pi_column_name):
    """Splits rows based on semicolon in the specified PI column and expands them."""
    expanded_rows = []
    for index, row in df.iterrows():
        pi_string = row[pi_column_name]
        if pd.isna(pi_string):
            expanded_rows.append(row.to_dict())
            continue

        names = [name.strip() for name in str(pi_string).split(';') if name.strip()]

        if len(names) > 1:
            # Split into multiple rows
            for name in names:
                new_row = row.to_dict()
                new_row[pi_column_name] = name
                expanded_rows.append(new_row)
        else:
            # Keep the original row if no splitting occurred or only one name
            expanded_rows.append(row.to_dict())
            
    return pd.DataFrame(expanded_rows, columns=df.columns)

def read_csv_with_encoding(file_path):
    """Reads a CSV file trying different encodings."""
    encodings = ['utf-8', 'latin1', 'cp1252', 'gbk']

    for encoding in encodings:
        try:
            df = pd.read_csv(file_path, encoding=encoding)
            print(f"Successfully read {file_path} with {encoding} encoding")
            return df
        except UnicodeDecodeError:
            continue
        except Exception as e:
            print(f"Error reading {file_path} with {encoding} encoding: {str(e)}")
            continue

    raise Exception(f"Could not read {file_path} with any of the attempted encodings")

def main():
    # Read the PI List CSV file
    pi_list_file = 'src/lib/py/PIList.csv'
    pi_list_df = read_csv_with_encoding(pi_list_file)

    # Check if the 'PrincipalInvestigator' column exists
    pi_column_name = 'PrincipalInvestigator'
    if pi_column_name not in pi_list_df.columns:
        raise Exception(f"Column '{pi_column_name}' not found in {pi_list_file}")
        
    print(f"Original PI list has {len(pi_list_df)} rows.")

    # Split and expand rows with concatenated PI names
    expanded_pi_df = split_and_expand_pi_rows(pi_list_df, pi_column_name)

    print(f"Expanded PI list has {len(expanded_pi_df)} rows.")
    # print("Expanded PI List (first 20 rows):\n", expanded_pi_df.head(20))

    # Save the expanded data to a new CSV
    expanded_pi_df.to_csv('src/lib/py/Expanded_PIList.csv', index=False, encoding='utf-8')
    print("Expanded PI list saved to Expanded_PIList.csv")

if __name__ == "__main__":
    main() 