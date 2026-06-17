const fs = require('fs');

const indexPath = 'C:/Users/maksi/.gemini/antigravity/scratch/underworld-scuba/index.html';
let content = fs.readFileSync(indexPath, 'utf8');

// Fix Team avatars
content = content.replace(/<div class="team-card-avatar img-ocean">[^<]*<\/div>/, '<div class="team-card-avatar" style="font-size:3rem;background:linear-gradient(135deg,#00d4aa,#0284c7);display:flex;align-items:center;justify-content:center;">👨‍🏫</div>');
content = content.replace(/<div class="team-card-avatar img-coral-reef">[^<]*<\/div>/, '<div class="team-card-avatar" style="font-size:3rem;background:linear-gradient(135deg,#10B981,#059669);display:flex;align-items:center;justify-content:center;">👩‍🏫</div>');
content = content.replace(/<div class="team-card-avatar img-tropical">[^<]*<\/div>/, '<div class="team-card-avatar" style="font-size:3rem;background:linear-gradient(135deg,#F59E0B,#D97706);display:flex;align-items:center;justify-content:center;">👨‍🔧</div>');
content = content.replace(/<div class="team-card-avatar img-warm">[^<]*<\/div>/, '<div class="team-card-avatar" style="font-size:3rem;background:linear-gradient(135deg,#EC4899,#BE185D);display:flex;align-items:center;justify-content:center;">📸</div>');

// Fix Equipment Service cards missing icons
content = content.replace(/<div class="icon-wrap"><\/div>\s*<h3>Equipment Service<\/h3>/, '<div class="icon-wrap">🔧</div>\n        <h3>Equipment Service</h3>');
content = content.replace(/<div class="icon-wrap"><\/div>\s*<h3>Equipment Rentals<\/h3>/, '<div class="icon-wrap">🤿</div>\n        <h3>Equipment Rentals</h3>');
content = content.replace(/<div class="icon-wrap"><\/div>\s*<h3>Pro Shop<\/h3>/, '<div class="icon-wrap">🛒</div>\n        <h3>Pro Shop</h3>');

// Fix Manitoba image
content = content.replace(/<div class="split-image img-cold"[^>]*>[\s\S]*?<\/div>/, '<div class="split-image" style="min-height:480px; border-radius:var(--radius-lg); background-image:url(\'pictures/Manitoba has more than you think.jpg\'); background-size:cover; background-position:center; box-shadow:var(--shadow-lg);"></div>');

// Fix Travel images
content = content.replace(/<div class="travel-card-bg img-tropical"><\/div>/, '<div class="travel-card-bg" style="background-image:url(\'pictures/Cozumel.jfif\'); background-size:cover; background-position:center;"></div>');
content = content.replace(/<div class="travel-card-bg img-egypt"><\/div>/, '<div class="travel-card-bg" style="background-image:url(\'pictures/Red Sea Egypt.jpeg\'); background-size:cover; background-position:center;"></div>');
content = content.replace(/<div class="travel-card-bg img-cenote"><\/div>/, '<div class="travel-card-bg" style="background-image:url(\'pictures/Playa Del Carmen.jpg\'); background-size:cover; background-position:center;"></div>');

// Fix broken quote in testimonial (Advanced Open Water ?'? Trip)
content = content.replace(/Advanced Open Water [^A-Z]*Trip:/, 'Advanced Open Water | Trip:');

fs.writeFileSync(indexPath, content, 'utf8');
console.log("Updated index.html successfully.");
