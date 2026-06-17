const fs = require('fs');

const path = 'C:/Users/maksi/.gemini/antigravity/scratch/underworld-scuba/manitoba.html';
let content = fs.readFileSync(path, 'utf8');

// 1. Remove Local Quarries section
// Find the exact block
const quarriesRegex = /<!-- Site 4: Local Quarries -->[\s\S]*?All levels — ideal for course training<\/span>\s*<\/div>\s*<\/div>\s*<\/div>/;
content = content.replace(quarriesRegex, '');

// 2. Add Ice Dive image to Essential Gear section
content = content.replace(
  /<div class="split-image img-night"><\/div>/, 
  '<div class="split-image" style="min-height:480px; border-radius:var(--radius-lg); background-image:url(\'Pictures/Ice Dive.jfif\'); background-size:cover; background-position:center; box-shadow:var(--shadow-lg);"></div>'
);

fs.writeFileSync(path, content, 'utf8');
console.log("manitoba.html updated successfully!");
