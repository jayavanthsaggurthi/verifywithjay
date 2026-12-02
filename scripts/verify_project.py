import os
import re

workspace = r'c:\Users\Dell\OneDrive\Desktop\Digicomm\Antigravity_projects\VerifywithJay'

files = [
    'index.html',
    'css/dashboard.css',
    'js/canvas-bg.js',
    'js/audio.js',
    'js/curriculum.js',
    'js/dashboard.js'
]

print("=== File Existence & Non-Zero Check ===")
for rel_path in files:
    full_path = os.path.join(workspace, rel_path)
    if os.path.exists(full_path):
        size = os.path.getsize(full_path)
        print(f"  [OK] {rel_path} ({size:,} bytes)")
    else:
        print(f"  [MISSING] {rel_path}")

print("\n=== JS & CSS Bracket Balance Check ===")
for rel_path in ['css/dashboard.css', 'js/curriculum.js', 'js/dashboard.js']:
    full_path = os.path.join(workspace, rel_path)
    with open(full_path, 'r', encoding='utf-8') as f:
        text = f.read()

    # Simple bracket counting outside strings (approximate)
    curly = text.count('{') - text.count('}')
    square = text.count('[') - text.count(']')
    print(f"  {rel_path}: curlies delta={curly}, brackets delta={square}")

print("\n=== Verification Completed ===")
