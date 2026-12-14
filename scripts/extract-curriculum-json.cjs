/**
 * VerifyWithJay — Extract Curriculum Data to JSON Files
 * Run with: node scripts/extract-curriculum-json.cjs
 * Outputs: data/curriculum.json, data/tracks/*.json
 *
 * This script reads from the existing data/curriculum.json and creates individual track files.
 * The main curriculum.json is already generated and kept in sync.
 */

const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'data');
const curriculumPath = path.join(dataDir, 'curriculum.json');

// Check if curriculum.json already exists
if (!fs.existsSync(curriculumPath)) {
  console.error('curriculum.json not found in data/. The curriculum data should already exist.');
  process.exit(1);
}

const curriculum = JSON.parse(fs.readFileSync(curriculumPath, 'utf-8'));

// Ensure output directories exist
const tracksDir = path.join(dataDir, 'tracks');
fs.mkdirSync(tracksDir, { recursive: true });

// Write individual track files for easier loading
curriculum.tracks.forEach(track => {
  const trackFile = path.join(tracksDir, `${track.id}.json`);
  fs.writeFileSync(trackFile, JSON.stringify(track, null, 2));
  console.log(`✓ Written: data/tracks/${track.id}.json`);
});

// Generate topic map for routing
const topicMap = {};
curriculum.tracks.forEach(track => {
  track.topics.forEach(topic => {
    topic.subtopics.forEach(subtopic => {
      topicMap[subtopic.id] = {
        trackId: track.id,
        trackTitle: track.title,
        trackColor: track.color,
        topicId: topic.id,
        topicTitle: topic.title,
        topicNumber: topic.number,
        subtopicId: subtopic.id,
        subtopicTitle: subtopic.title,
        summary: subtopic.summary,
        difficulty: subtopic.difficulty,
      };
    });
  });
});

fs.writeFileSync(
  path.join(dataDir, 'topic-map.json'),
  JSON.stringify(topicMap, null, 2)
);
console.log('✓ Written: data/topic-map.json');

// Also write embedded JS bundle for file:// / offline fallback
const jsDir = path.join(__dirname, '..', 'js');
fs.writeFileSync(
  path.join(jsDir, 'curriculum-data.js'),
  `/* Auto-generated from data/curriculum.json for offline / file:// compatibility */\nwindow.CURRICULUM = ${JSON.stringify(curriculum)};\n`
);
console.log('✓ Written: js/curriculum-data.js');


console.log('\n✅ Curriculum extraction complete!');
console.log(`   Tracks: ${curriculum.tracks.length}`);
console.log(`   Total topics: ${curriculum.tracks.reduce((sum, t) => sum + t.topics.length, 0)}`);
console.log(`   Total subtopics: ${Object.keys(topicMap).length}`);