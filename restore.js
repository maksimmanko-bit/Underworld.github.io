const fs = require('fs');

let content = fs.readFileSync('C:/Users/maksi/.gemini/antigravity/scratch/underworld-scuba/index.html', 'utf8');

// Use regex to ignore line ending differences
const regex = /<div class="trust-item">\s*<span class="number" data-counter="100" data-suffix="%">0%<\/span>\s*<div class="text-center mb-4 reveal">/;

const replaceWith = `<div class="trust-item">
        <span class="number" data-counter="100" data-suffix="%">0%</span>
        <span class="label">Safety Record</span>
      </div>
    </div>
  </div>
</section>

<!-- ===== WHY SCUBA SECTION ===== -->
<section class="section" id="why-scuba">
  <div class="container">
    <div class="text-center mb-4 reveal">
      <p class="section-label" style="justify-content:center">Why Scuba Diving?</p>
      <h2>Discover a World That<br><span class="text-gradient">Changes Everything</span></h2>
      <p class="section-subtitle" style="margin:0 auto">Scuba diving isn't just a hobby - it's a doorway to a world of weightless freedom, breathtaking marine life, and a global community of adventurers.</p>
    </div>
    <div class="grid grid-3 stagger-children" style="margin-top:3rem">
      <div class="card icon-card">
        <div class="icon-wrap">🫧</div>
        <h3>Weightless Freedom</h3>
        <p>Experience true weightlessness as you glide through crystal-clear water. Stress melts away with every breath - it's the closest thing to flying on earth.</p>
      </div>
      <div class="card icon-card">
        <div class="icon-wrap">🐢</div>
        <h3>Incredible Encounters</h3>
        <p>Swim alongside sea turtles, explore vibrant coral reefs, and witness marine life that most people only see in documentaries. Every dive is a new adventure.</p>
      </div>
      <div class="card icon-card">
        <div class="icon-wrap">🌍</div>
        <h3>Global Community</h3>
        <p>Join a worldwide family of 28+ million PADI divers. Your certification is a passport to dive anywhere on Earth - from Manitoba lakes to tropical reefs.</p>
      </div>
    </div>
  </div>
</section>

<!-- ===== COURSE PATHWAY ===== -->
<section class="section section-dark" id="courses">
  <div class="container">
    <div class="text-center mb-4 reveal">`;

if (regex.test(content)) {
  content = content.replace(regex, replaceWith);
  fs.writeFileSync('C:/Users/maksi/.gemini/antigravity/scratch/underworld-scuba/index.html', content, 'utf8');
  console.log("Successfully restored index.html structure.");
} else {
  console.log("Could not find the corrupted section via regex.");
}
