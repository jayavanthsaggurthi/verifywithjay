import re

with open(r'c:\Users\Dell\OneDrive\Desktop\Digicomm\Antigravity_projects\VerifywithJay\js\curriculum.js', 'r', encoding='utf-8') as f:
    content = f.read()

tracks = re.findall(r'id:\s*"(digital|verilog|systemverilog|uvm)"', content)
print("Found track IDs:", tracks)

chapters = re.findall(r'id:\s*"([a-z0-9\-]+)",\s*number:\s*"([^"]+)",\s*title:\s*"([^"]+)"', content)
print(f"Total chapters: {len(chapters)}")
for cid, cnum, ctitle in chapters:
    print(f"  [{cid}] {cnum}: {ctitle}")
