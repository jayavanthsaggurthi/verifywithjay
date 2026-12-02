import re
import json
import random

# Read js/quiz-bank.js
with open('js/quiz-bank.js', 'r', encoding='utf-8') as f:
    content = f.read()

# We can parse the questions using regex or JSON-like block
# Each question object has:
# q: "...",
# opts: [...],
# ans: 0,
# exp: "..."

pattern = re.compile(r'\{\s*q:\s*(".*?"|\'.*?\'),\s*opts:\s*\[(.*?)\],\s*ans:\s*(\d+),\s*exp:\s*(".*?"|\'.*?\')\s*\}', re.DOTALL)

# Set seed for reproducibility while ensuring distribution across 0, 1, 2, 3
rng = random.Random(42)

def replacer(match):
    q_str = match.group(1)
    opts_raw = match.group(2)
    old_ans = int(match.group(3))
    exp_str = match.group(4)

    # Extract options as list of string literals
    # We can use regex to find each quoted option
    opt_matches = re.findall(r'("(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\')', opts_raw)
    if len(opt_matches) < 2:
        return match.group(0)

    correct_opt = opt_matches[old_ans]
    # Shuffle options
    shuffled = list(opt_matches)
    rng.shuffle(shuffled)
    new_ans = shuffled.index(correct_opt)

    opts_formatted = ',\n        '.join(shuffled)
    return f"""{{\n      q: {q_str},\n      opts: [\n        {opts_formatted}\n      ],\n      ans: {new_ans},\n      exp: {exp_str}\n    }}"""

new_content = pattern.sub(replacer, content)

with open('js/quiz-bank.js', 'w', encoding='utf-8') as f:
    f.write(new_content)

print("Successfully shuffled quiz options and distributed answers across A, B, C, D!")
