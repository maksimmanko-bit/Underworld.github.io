const fs = require('fs');
const path = require('path');
const dir = 'C:/Users/maksi/.gemini/antigravity/scratch/underworld-scuba';

// 1. Fix learn-to-dive.html
const learnPath = path.join(dir, 'learn-to-dive.html');
let learnContent = fs.readFileSync(learnPath, 'utf8');

// From Zero to Hero
learnContent = learnContent.replace(/<div class="path-icon mb-2"><\/div>\s*<h4>Open Water<\/h4>/, '<div class="path-icon mb-2">🤿</div>\n              <h4>Open Water</h4>');
learnContent = learnContent.replace(/<div class="path-icon mb-2"><\/div>\s*<h4>Advanced OW<\/h4>/, '<div class="path-icon mb-2">🧭</div>\n              <h4>Advanced OW</h4>');
learnContent = learnContent.replace(/<div class="path-icon mb-2"><\/div>\s*<h4>Rescue Diver<\/h4>/, '<div class="path-icon mb-2">🆘</div>\n              <h4>Rescue Diver</h4>');
learnContent = learnContent.replace(/<div class="path-icon mb-2"><\/div>\s*<h4>Instructor \(IDC\)<\/h4>/, '<div class="path-icon mb-2">🎓</div>\n              <h4>Instructor (IDC)</h4>');

// Master Your Passion
learnContent = learnContent.replace(/<div style="font-size:2.5rem;margin-bottom:0.75rem"><\/div>\s*<h4>Night Diving<\/h4>/, '<div style="font-size:2.5rem;margin-bottom:0.75rem">🌙</div>\n            <h4>Night Diving</h4>');
learnContent = learnContent.replace(/<div style="font-size:2.5rem;margin-bottom:0.75rem"><\/div>\s*<h4>Wreck Diving<\/h4>/, '<div style="font-size:2.5rem;margin-bottom:0.75rem">⚓</div>\n            <h4>Wreck Diving</h4>');
learnContent = learnContent.replace(/<div style="font-size:2.5rem;margin-bottom:0.75rem"><\/div>\s*<h4>Drysuit Diving<\/h4>/, '<div style="font-size:2.5rem;margin-bottom:0.75rem">🧊</div>\n            <h4>Drysuit Diving</h4>');
learnContent = learnContent.replace(/<div style="font-size:2.5rem;margin-bottom:0.75rem"><\/div>\s*<h4>Enriched Air \(Nitrox\)<\/h4>/, '<div style="font-size:2.5rem;margin-bottom:0.75rem">🟢</div>\n            <h4>Enriched Air (Nitrox)</h4>');
learnContent = learnContent.replace(/<div style="font-size:2.5rem;margin-bottom:0.75rem"><\/div>\s*<h4>Underwater Photography<\/h4>/, '<div style="font-size:2.5rem;margin-bottom:0.75rem">📸</div>\n            <h4>Underwater Photography</h4>');
learnContent = learnContent.replace(/<div style="font-size:2.5rem;margin-bottom:0.75rem"><\/div>\s*<h4>Underwater Navigation<\/h4>/, '<div style="font-size:2.5rem;margin-bottom:0.75rem">🧭</div>\n            <h4>Underwater Navigation</h4>');

fs.writeFileSync(learnPath, learnContent, 'utf8');

// 2. Fix travel.html
const travelPath = path.join(dir, 'travel.html');
let travelContent = fs.readFileSync(travelPath, 'utf8');
travelContent = travelContent.replace(/<div class="travel-card-image img-warm">/, '<div class="travel-card-image" style="background-image:url(\'Pictures/Cuba.jfif\'); background-size:cover; background-position:center;">');
travelContent = travelContent.replace(/<div class="travel-card-image img-philippines">/, '<div class="travel-card-image" style="background-image:url(\'Pictures/Philippines.jpg\'); background-size:cover; background-position:center;">');
travelContent = travelContent.replace(/<div class="split-image img-deep"><\/div>/, '<div class="split-image" style="min-height:480px; border-radius:var(--radius-lg); background-image:url(\'Pictures/Custom & Private Group Trips.jpg\'); background-size:cover; background-position:center; box-shadow:var(--shadow-lg);"></div>');
fs.writeFileSync(travelPath, travelContent, 'utf8');

// 3. Fix manitoba.html
const manitobaPath = path.join(dir, 'manitoba.html');
let manitobaContent = fs.readFileSync(manitobaPath, 'utf8');
manitobaContent = manitobaContent.replace(/<div class="site-card-image img-deep">/, '<div class="site-card-image" style="background-image:url(\'Pictures/West Hawk Lake.jpg\'); background-size:cover; background-position:center;">');
manitobaContent = manitobaContent.replace(/<div class="site-card-image img-cold">/, '<div class="site-card-image" style="background-image:url(\'Pictures/Falcon Lake.jpg\'); background-size:cover; background-position:center;">');
// Replace Nutimik Lake with Clear Lake and apply image
manitobaContent = manitobaContent.replace(/Nutimik Lake/g, 'Clear Lake');
manitobaContent = manitobaContent.replace(/<div class="site-card-image img-ocean">/, '<div class="site-card-image" style="background-image:url(\'Pictures/Clear Lake.jpg\'); background-size:cover; background-position:center;">');

fs.writeFileSync(manitobaPath, manitobaContent, 'utf8');

console.log("Updated learn-to-dive.html, travel.html, and manitoba.html successfully.");
