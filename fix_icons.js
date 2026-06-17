const fs = require('fs');
const path = require('path');
const dir = 'C:/Users/maksi/.gemini/antigravity/scratch/underworld-scuba';

const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

const keywords = {
  'deep': 'fa-arrow-down',
  'night': 'fa-moon',
  'wreck': 'fa-ship',
  'photo': 'fa-camera',
  'drysuit': 'fa-temperature-low',
  'ice': 'fa-icicles',
  'navigat': 'fa-compass',
  'rescue': 'fa-life-ring',
  'master': 'fa-crown',
  'guarantee': 'fa-shield-alt',
  'fish': 'fa-fish',
  'search': 'fa-search',
  'boat': 'fa-ship',
  'drift': 'fa-wind',
  'nitrox': 'fa-burn',
  'peak': 'fa-level-up-alt',
  'divemaster': 'fa-star',
  'instructor': 'fa-user-graduate',
  'pro': 'fa-briefcase',
  'emergency': 'fa-first-aid',
  'equipment': 'fa-tools',
  'career': 'fa-chart-line'
};

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  let changed = false;

  // Regex to match div containing ONLY 2 to 5 question marks, and capture the following context
  const regex = /(<div[^>]*>)\s*\?{2,5}\s*(<\/div>)([\s\S]{0,300})/gi;
  
  content = content.replace(regex, (match, p1, p2, p3) => {
    changed = true;
    let icon = 'fa-water'; // default safe icon
    
    // Check context (p3) for keywords
    const context = p3.toLowerCase();
    for (const [key, val] of Object.entries(keywords)) {
      if (context.includes(key)) {
        icon = val;
        break; // take first match
      }
    }
    
    // Ensure font awesome color stands out slightly, matching the premium theme
    return `${p1}<i class="fas ${icon}" style="color: var(--primary);"></i>${p2}${p3}`;
  });
  
  // Specific catch for the rescue-diver large center icon which might be missed if it has no classes
  const regexRescue = /(<div[^>]*>)\?\?(<\/div>)/g;
  content = content.replace(regexRescue, (match, p1, p2) => {
      changed = true;
      return `${p1}<i class="fas fa-life-ring" style="color: var(--primary);"></i>${p2}`;
  });

  if (changed) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Fixed icons in ${file}`);
  }
});
console.log('Icon fixing complete.');
