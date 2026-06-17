const fs = require('fs');

const travelPath = 'C:/Users/maksi/.gemini/antigravity/scratch/underworld-scuba/travel.html';
let content = fs.readFileSync(travelPath, 'utf8');

// Fix Travel images in travel.html
content = content.replace(/<div class="travel-card-image img-tropical">/, '<div class="travel-card-image" style="background-image:url(\'pictures/Cozumel.jfif\'); background-size:cover; background-position:center;">');
content = content.replace(/<div class="travel-card-image img-egypt">/, '<div class="travel-card-image" style="background-image:url(\'pictures/Red Sea Egypt.jpeg\'); background-size:cover; background-position:center;">');
content = content.replace(/<div class="travel-card-image img-cenote">/, '<div class="travel-card-image" style="background-image:url(\'pictures/Playa Del Carmen.jpg\'); background-size:cover; background-position:center;">');

fs.writeFileSync(travelPath, content, 'utf8');
console.log("Updated travel.html successfully.");
