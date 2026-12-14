/**
 * VerifyWithJay — Extract Interview Prep Data to JSON Files
 * Run with: node scripts/extract-interview-prep-json.cjs
 * Outputs: data/interview-prep.json
 */

const fs = require('fs');
const path = require('path');

// Read the interview-prep.js file
const interviewPath = path.join(__dirname, '..', 'js', 'interview-prep.js');
const content = fs.readFileSync(interviewPath, 'utf-8');

// Extract the INTERVIEW_PREP_DATA array
const startMarker = 'window.INTERVIEW_PREP_DATA = ';
const startIdx = content.indexOf(startMarker);
if (startIdx === -1) {
  console.error('Could not find INTERVIEW_PREP_DATA in interview-prep.js');
  process.exit(1);
}

const jsonStart = startIdx + startMarker.length;
let braceCount = 0;
let bracketCount = 0;
let inString = false;
let stringChar = '';
let escaped = false;
let jsonEnd = -1;

for (let i = jsonStart; i < content.length; i++) {
  const char = content[i];

  if (inString) {
    if (escaped) {
      escaped = false;
    } else if (char === '\\') {
      escaped = true;
    } else if (char === stringChar) {
      inString = false;
    }
    continue;
  }

  if (char === '"' || char === "'" || char === '`') {
    inString = true;
    stringChar = char;
    continue;
  }

  if (char === '{') {
    braceCount++;
  } else if (char === '}') {
    braceCount--;
  } else if (char === '[') {
    bracketCount++;
  } else if (char === ']') {
    bracketCount--;
    if (bracketCount === 0 && braceCount === 0) {
      jsonEnd = i + 1;
      break;
    }
  }
}

if (jsonEnd === -1) {
  console.error('Could not find matching closing bracket for INTERVIEW_PREP_DATA array');
  process.exit(1);
}

const jsonStr = content.slice(jsonStart, jsonEnd);

let interviewData;
try {
  interviewData = new Function('return ' + jsonStr)();
} catch (e) {
  console.error('Failed to parse interview prep data:', e.message);
  console.error('JSON string preview:', jsonStr.slice(0, 500));
  process.exit(1);
}

// Ensure output directory exists
const dataDir = path.join(__dirname, '..', 'data');
fs.mkdirSync(dataDir, { recursive: true });

// Write full interview-prep.json
fs.writeFileSync(
  path.join(dataDir, 'interview-prep.json'),
  JSON.stringify(interviewData, null, 2)
);
console.log('✓ Written: data/interview-prep.json');

// Generate summary
let totalQuestions = 0;
interviewData.forEach(topic => {
  const qCount = topic.questions.length;
  totalQuestions += qCount;
  console.log(`  ${topic.topicTitle}: ${qCount} questions`);
});

console.log(`\n✅ Interview prep extraction complete!`);
console.log(`   Topics: ${interviewData.length}`);
console.log(`   Total questions: ${totalQuestions}`);