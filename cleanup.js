const fs = require('fs');
const path = require('path');
const dir = 'C:/Users/maksi/.gemini/antigravity/scratch/underworld-scuba';

// Process all html files
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  let changed = false;

  // 1. Phone number replacement
  if (content.includes('204-555-0199')) {
    content = content.replace(/204-555-0199/g, '(204) 837-9047');
    changed = true;
  }

  // 2. Remove blog link from nav/footer
  const blogLinkRegex = /\s*<li><a href="blog\.html"[^>]*>Blog<\/a><\/li>/g;
  if (blogLinkRegex.test(content)) {
    content = content.replace(blogLinkRegex, '');
    changed = true;
  }
  
  // Also check if there's any other blog link (e.g. footer)
  const anyBlogLink = /\s*<a href="blog\.html"[^>]*>Blog<\/a>/g;
  if (anyBlogLink.test(content)) {
      content = content.replace(anyBlogLink, '');
      changed = true;
  }

  // 3. Remove "Buyer's Guides" block in equipment.html specifically
  if (file === 'equipment.html') {
    const buyersGuideRegex = /<!-- ===================== BUYER'S GUIDES ===================== -->[\s\S]*?<!-- ===================== BRANDS ===================== -->/;
    if (buyersGuideRegex.test(content)) {
      content = content.replace(buyersGuideRegex, '<!-- ===================== BRANDS ===================== -->');
      changed = true;
    }
  }

  if (changed) {
    fs.writeFileSync(filePath, content, 'utf8');
  }
});

// Remove blog.html
const blogPath = path.join(dir, 'blog.html');
if (fs.existsSync(blogPath)) {
  fs.unlinkSync(blogPath);
}

console.log('Cleanup complete!');
