import fitz
import re
import json

def parse_pdf(path, prefix):
    doc = fitz.open(path)
    full_text = '\n'.join(page.get_text() for page in doc)
    lines = [l.strip() for l in full_text.split('\n') if l.strip()]
    
    topics = []
    current_topic = None
    
    topic_pattern = re.compile(rf'^{prefix}\s+(\d+)\s*:\s*(.+)$')
    
    i = 0
    while i < len(lines):
        line = lines[i]
        m = topic_pattern.match(line)
        if m:
            if current_topic:
                topics.append(current_topic)
            current_topic = {
                'number': f'{prefix} {m.group(1)}',
                'title': m.group(2).strip(),
                'subtopics': []
            }
            i += 1
            continue
        
        # Check subtopics (format: "Subtopic Title: Subtopic Description...")
        if current_topic and ':' in line:
            # exclude header/footer artifacts
            if not any(ign in line for ign in ['REFERENCE', 'Page ', 'IEEE', 'Digital Electronics', 'Universal Verification']):
                parts = line.split(':', 1)
                t_candidate = parts[0].strip()
                d_candidate = parts[1].strip() if len(parts) > 1 else ''
                
                # Check if it's a valid subtopic title
                if 3 < len(t_candidate) < 90 and not t_candidate.lower().startswith('part ') and not t_candidate.startswith('http'):
                    j = i + 1
                    desc_parts = [d_candidate]
                    while j < len(lines):
                        next_line = lines[j]
                        if topic_pattern.match(next_line):
                            break
                        if ':' in next_line:
                            cand = next_line.split(':')[0].strip()
                            if 3 < len(cand) < 90 and not any(ign in next_line for ign in ['REFERENCE', 'Page ', 'IEEE']):
                                break
                        if any(ign in next_line for ign in ['REFERENCE', 'Page ', 'IEEE', 'Digital Electronics']):
                            j += 1
                            continue
                        desc_parts.append(next_line)
                        j += 1
                    
                    full_desc = ' '.join(p for p in desc_parts if p).strip()
                    current_topic['subtopics'].append({
                        'title': t_candidate,
                        'summary': full_desc
                    })
                    i = j
                    continue
        i += 1
        
    if current_topic:
        topics.append(current_topic)
    return topics

files = {
    'verilog': ('C:/Users/Dell/.gemini/antigravity/brain/2f770992-e920-4822-9df3-15fd74ba937e/.user_uploaded/media_1795588049641_09369515.pdf', 'Clause'),
    'digital': ('C:/Users/Dell/.gemini/antigravity/brain/2f770992-e920-4822-9df3-15fd74ba937e/.user_uploaded/media_1795588049648_253c1d91.pdf', 'Module'),
    'systemverilog': ('C:/Users/Dell/.gemini/antigravity/brain/2f770992-e920-4822-9df3-15fd74ba937e/.user_uploaded/media_1795588049722_f9c16df2.pdf', 'Clause'),
    'uvm': ('C:/Users/Dell/.gemini/antigravity/brain/2f770992-e920-4822-9df3-15fd74ba937e/.user_uploaded/media_1795588049722_fb80a3b3.pdf', 'Clause')
}

extracted = {}
for name, (path, pfx) in files.items():
    res = parse_pdf(path, pfx)
    extracted[name] = res
    total_subs = sum(len(t['subtopics']) for t in res)
    print(f'{name.upper()}: {len(res)} topics, {total_subs} subtopics')

with open('scripts/extracted_curriculum.json', 'w', encoding='utf-8') as out:
    json.dump(extracted, out, indent=2)

print('Saved to scripts/extracted_curriculum.json')
