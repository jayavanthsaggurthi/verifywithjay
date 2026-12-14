/**
 * VerifyWithJay — Extract Quiz Bank Data to JSON Files
 * Run with: node scripts/extract-quiz-bank-json.cjs
 * Outputs: data/quiz-bank.json
 */

const fs = require('fs');
const path = require('path');

// Read the quiz-bank.js file
const quizBankPath = path.join(__dirname, '..', 'js', 'quiz-bank.js');
const content = fs.readFileSync(quizBankPath, 'utf-8');

// Extract the QUIZ_BANK object
const startMarker = 'window.QUIZ_BANK = ';
const startIdx = content.indexOf(startMarker);
if (startIdx === -1) {
  console.error('Could not find QUIZ_BANK in quiz-bank.js');
  process.exit(1);
}

const jsonStart = startIdx + startMarker.length;
let braceCount = 0;
let inString = false;
let stringChar = '';
let escaped = false;
let jsonEnd = -1;

for (let i = jsonStart; i < content.length; i++) {
  const char = content[i];
  const prevChar = content[i - 1];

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
    if (braceCount === 0) {
      jsonEnd = i + 1;
      break;
    }
  }
}

if (jsonEnd === -1) {
  console.error('Could not find matching closing brace for QUIZ_BANK object');
  process.exit(1);
}

const jsonStr = content.slice(jsonStart, jsonEnd);

let quizBank;
try {
  quizBank = new Function('return ' + jsonStr)();
} catch (e) {
  console.error('Failed to parse quiz bank:', e.message);
  console.error('JSON string preview:', jsonStr.slice(0, 500));
  process.exit(1);
}

// Ensure output directory exists
const dataDir = path.join(__dirname, '..', 'data');
fs.mkdirSync(dataDir, { recursive: true });

// Write full quiz-bank.json
fs.writeFileSync(
  path.join(dataDir, 'quiz-bank.json'),
  JSON.stringify(quizBank, null, 2)
);
console.log('✓ Written: data/quiz-bank.json');

// Generate summary
let totalQuestions = 0;
Object.entries(quizBank).forEach(([subjectKey, subject]) => {
  subject.topics.forEach(topic => {
    totalQuestions += topic.questions.length;
  });
  console.log(`  ${subject.title}: ${subject.topics.length} topics, ${subject.topics.reduce((sum, t) => sum + t.questions.length, 0)} questions`);
});

console.log(`\n✅ Quiz bank extraction complete!`);
console.log(`   Subjects: ${Object.keys(quizBank).length}`);
console.log(`   Total questions: ${totalQuestions}`);