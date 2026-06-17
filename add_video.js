const fs = require('fs');
const path = require('path');
const dir = 'C:/Users/maksi/.gemini/antigravity/scratch/underworld-scuba';

// 1. Update index.html
const indexPath = path.join(dir, 'index.html');
let indexContent = fs.readFileSync(indexPath, 'utf8');

const heroRegex = /<section class="hero img-deep">/;
const newHero = `<section class="hero img-deep" style="position: relative; overflow: hidden;">
      <video class="hero-video" autoplay loop muted playsinline poster="Pictures/Travel 2.jpg">
        <source src="Pictures/hero-video.mp4" type="video/mp4">
      </video>`;

if (indexContent.includes('<section class="hero img-deep">')) {
  indexContent = indexContent.replace(heroRegex, newHero);
  fs.writeFileSync(indexPath, indexContent, 'utf8');
}

// 2. Update styles.css
const cssPath = path.join(dir, 'css', 'styles.css');
let cssContent = fs.readFileSync(cssPath, 'utf8');

if (!cssContent.includes('.hero-video')) {
  cssContent += `
/* --- Hero Video Background --- */
.hero-video {
  position: absolute;
  top: 50%;
  left: 50%;
  min-width: 100%;
  min-height: 100%;
  width: auto;
  height: auto;
  transform: translateX(-50%) translateY(-50%);
  z-index: 0;
  object-fit: cover;
  opacity: 0.6; /* Blends nicely with the dark overlay */
  pointer-events: none;
}
.hero .hero-overlay {
  z-index: 1; /* Ensure overlay sits above video */
}
.hero .container {
  z-index: 2; /* Ensure text sits above overlay */
  position: relative;
}
`;
  fs.writeFileSync(cssPath, cssContent, 'utf8');
}

console.log("Video background structure added successfully.");
