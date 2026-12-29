// Writes the file that the assistant's API reads (npm run lines). A test fails when it is out of date.
import { writeFileSync } from 'fs';
import { asked, groups, replies } from './src/data/lines.js';

writeFileSync('./api/profile_lines.json', JSON.stringify({ replies, asked, groups }, null, 1) + '\n');
