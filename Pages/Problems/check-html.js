const fs = require('fs');
const path = require('path');

// Change this path if your .cshtml files are in a different folder
const files = fs.readdirSync('./Pages').filter(f => f.endsWith('.cshtml'));

let hasError = false;

files.forEach(file => {
  const content = fs.readFileSync(path.join('./Pages', file), 'utf8');
  if (content.includes('<h2>') && content.includes('<h2>') && !content.includes('</h2>')) {
    console.error(`ERROR in ${file}: Unclosed <h2> tag found!`);
    hasError = true;
  }
});

if (hasError) {
  process.exit(1); // This makes the build fail
}
console.log('HTML check passed');
