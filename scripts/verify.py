import glob

def check_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    print(f"Verified {filepath} ({len(content)} characters, {len(content.splitlines())} lines)")

for f in sorted(glob.glob('js/*.js') + ['index.html', 'css/style.css']):
    check_file(f)

print("All files read without Unicode or encoding errors.")
