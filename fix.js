const fs = require('fs');
const path = require('path');
const dir = 'C:/Users/maksi/.gemini/antigravity/scratch/underworld-scuba';

const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));
files.forEach(f => {
  const filePath = path.join(dir, f);
  let content = fs.readFileSync(filePath, 'utf8');

  // Fix literal powershell backtick-n
  content = content.replace(/`n\s*/g, '\n        ');

  // Fix Cyrillic mojibake (from Windows-1252 reading UTF-8)
  content = content.replace(/вЂ“/g, '-');
  content = content.replace(/вЂ”/g, '—');
  content = content.replace(/пїЅ/g, ''); 
  content = content.replace(/\uFFFD/g, ''); 
  
  fs.writeFileSync(filePath, content, 'utf8');
});
console.log('Node.js cleanup complete.');
