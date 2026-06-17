const fs = require('fs');
const path = require('path');
const dir = 'C:/Users/maksi/.gemini/antigravity/scratch/underworld-scuba';

// 1. Globally replace broken bullet points in all html files
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));
files.forEach(f => {
  const filePath = path.join(dir, f);
  let content = fs.readFileSync(filePath, 'utf8');
  if (content.includes('вЂў')) {
    content = content.replace(/вЂў/g, '•');
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Fixed bullets in ${f}`);
  }
});

// 2. Fix Equipment images in index.html
const indexPath = path.join(dir, 'index.html');
let indexContent = fs.readFileSync(indexPath, 'utf8');

indexContent = indexContent.replace(
  /<div class="equipment-card-image img-ocean" [^>]*>[^<]*<\/div>/,
  '<div class="equipment-card-image" style="background-image:url(\'pictures/mask.jpg\'); background-size:cover; background-position:center;"></div>'
);

indexContent = indexContent.replace(
  /<div class="equipment-card-image img-coral-reef" [^>]*>[^<]*<\/div>/,
  '<div class="equipment-card-image" style="background-image:url(\'pictures/dive computer.jpg\'); background-size:cover; background-position:center;"></div>'
);

indexContent = indexContent.replace(
  /<div class="equipment-card-image img-deep" [^>]*>[^<]*<\/div>/,
  '<div class="equipment-card-image" style="background-image:url(\'pictures/regulator.jpg\'); background-size:cover; background-position:center;"></div>'
);

indexContent = indexContent.replace(
  /<div class="equipment-card-image img-cold" [^>]*>[^<]*<\/div>/,
  '<div class="equipment-card-image" style="background-image:url(\'pictures/Drysuit.jpg\'); background-size:cover; background-position:center;"></div>'
);

fs.writeFileSync(indexPath, indexContent, 'utf8');
console.log("Updated equipment images in index.html");
