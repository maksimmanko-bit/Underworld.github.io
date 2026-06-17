const fs = require('fs');
const path = require('path');
const dir = 'C:/Users/maksi/.gemini/antigravity/scratch/underworld-scuba';

const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  let changed = false;

  // Simple replacer without consuming trailing text
  content = content.replace(/(<div[^>]*>)\s*\?+\s*(<\/div>)/gi, (match, p1, p2) => {
    changed = true;
    return `${p1}<i class="fas fa-water" style="color: var(--primary);"></i>${p2}`;
  });

  if (changed) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Fixed remaining icons in ${file}`);
  }
});
