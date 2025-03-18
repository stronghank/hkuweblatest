import os
import json

def combine_json_files(folder_path, output_file):
    combined_data = []

    # Loop through all files in the specified directory
    for filename in os.listdir(folder_path):
        if filename.endswith('.json'):
            file_path = os.path.join(folder_path, filename)
            with open(file_path, 'r', encoding='utf-8') as json_file:
                try:
                    data = json.load(json_file)
                    combined_data.append(data)
                except json.JSONDecodeError:
                    print(f"Error decoding JSON from file: {filename}")

    # Write the combined data to a new JSON file
    with open(output_file, 'w', encoding='utf-8') as output_json_file:
        json.dump(combined_data, output_json_file, ensure_ascii=False, indent=4)

    print(f"Combined JSON files into {output_file}")

# Example usage
folder_path = 'C:\\Users\\stron\\Downloads\\results\\results'
output_file = 'combined.json'
combine_json_files(folder_path, output_file)