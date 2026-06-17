const fs = require('fs');
const path = require('path');
const dir = 'C:/Users/maksi/.gemini/antigravity/scratch/underworld-scuba';

/* ============================
   1. UPDATE JS (main.js)
   ============================ */
const jsPath = path.join(dir, 'js', 'main.js');
let jsContent = fs.readFileSync(jsPath, 'utf8');

if (!jsContent.includes('initQuiz()')) {
  jsContent = jsContent.replace(/initWeatherWidgets\(\);\s*}\);/, "initWeatherWidgets();\n  initQuiz();\n  initStickyBar();\n  initBeforeAfterSlider();\n});");

  jsContent += "\n\n/* --- 25. Interactive Quiz --- */\n" +
  "function initQuiz() {\n" +
  "  const quizApp = document.getElementById('quiz-app');\n" +
  "  if (!quizApp) return;\n\n" +
  "  const steps = quizApp.querySelectorAll('.quiz-step');\n" +
  "  const btns = quizApp.querySelectorAll('.quiz-btn');\n" +
  "  const backs = quizApp.querySelectorAll('.quiz-back');\n" +
  "  const restarts = quizApp.querySelectorAll('.quiz-restart');\n\n" +
  "  function showStep(id) {\n" +
  "    steps.forEach(step => {\n" +
  "      step.style.opacity = '0';\n" +
  "      step.style.pointerEvents = 'none';\n" +
  "      step.classList.remove('active');\n" +
  "    });\n" +
  "    const target = document.getElementById(id);\n" +
  "    if (target) {\n" +
  "      target.style.opacity = '1';\n" +
  "      target.style.pointerEvents = 'auto';\n" +
  "      target.classList.add('active');\n" +
  "      quizApp.style.minHeight = target.offsetHeight + 40 + 'px';\n" +
  "    }\n" +
  "  }\n\n" +
  "  btns.forEach(btn => {\n" +
  "    btn.addEventListener('click', () => {\n" +
  "      showStep('quiz-' + btn.getAttribute('data-next'));\n" +
  "    });\n" +
  "  });\n\n" +
  "  backs.forEach(btn => {\n" +
  "    btn.addEventListener('click', () => {\n" +
  "      showStep('quiz-' + btn.getAttribute('data-prev'));\n" +
  "    });\n" +
  "  });\n\n" +
  "  restarts.forEach(btn => {\n" +
  "    btn.addEventListener('click', () => {\n" +
  "      showStep('quiz-step-1');\n" +
  "    });\n" +
  "  });\n  \n" +
  "  setTimeout(() => {\n" +
  "    const first = document.getElementById('quiz-step-1');\n" +
  "    if (first) quizApp.style.minHeight = first.offsetHeight + 40 + 'px';\n" +
  "  }, 100);\n" +
  "}\n\n" +
  "/* --- 26. Sticky Booking Bar --- */\n" +
  "function initStickyBar() {\n" +
  "  const stickyBar = document.getElementById('sticky-booking-bar');\n" +
  "  if (!stickyBar) return;\n  \n" +
  "  const hero = document.querySelector('.hero');\n" +
  "  if (!hero) {\n" +
  "    stickyBar.classList.add('visible');\n" +
  "    return;\n" +
  "  }\n\n" +
  "  const observer = new IntersectionObserver((entries) => {\n" +
  "    entries.forEach(entry => {\n" +
  "      if (!entry.isIntersecting) {\n" +
  "        stickyBar.classList.add('visible');\n" +
  "      } else {\n" +
  "        stickyBar.classList.remove('visible');\n" +
  "      }\n" +
  "    });\n" +
  "  }, { threshold: 0.1 });\n\n" +
  "  observer.observe(hero);\n" +
  "}\n\n" +
  "/* --- 27. Before/After Slider --- */\n" +
  "function initBeforeAfterSlider() {\n" +
  "  const slider = document.getElementById('ba-slider');\n" +
  "  const beforeImage = document.getElementById('ba-before-image');\n" +
  "  const line = document.getElementById('ba-slider-line');\n" +
  "  const btn = document.getElementById('ba-slider-btn');\n  \n" +
  "  if (!slider || !beforeImage) return;\n\n" +
  "  slider.addEventListener('input', (e) => {\n" +
  "    const val = e.target.value;\n" +
  "    beforeImage.style.clipPath = `polygon(0 0, ${val}% 0, ${val}% 100%, 0 100%)`;\n" +
  "    if(line) line.style.left = `${val}%`;\n" +
  "    if(btn) btn.style.left = `${val}%`;\n" +
  "  });\n" +
  "}\n";
  
  fs.writeFileSync(jsPath, jsContent, 'utf8');
}


/* ============================
   2. UPDATE CSS (styles.css)
   ============================ */
const cssPath = path.join(dir, 'css', 'styles.css');
let cssContent = fs.readFileSync(cssPath, 'utf8');

if (!cssContent.includes('.sticky-bar')) {
  cssContent += "\n/* --- Interactive Quiz --- */\n" +
".quiz-container { min-height: 350px; transition: min-height 0.3s ease; }\n" +
".quiz-btn { margin-bottom: 0.5rem; }\n" +
".quiz-step { left: 50% !important; transform: translateX(-50%); }\n" +
".quiz-step:not(.active) { visibility: hidden; }\n" +
".quiz-step.active { visibility: visible; }\n\n" +
"/* --- Sticky Booking Bar --- */\n" +
".sticky-bar {\n" +
"  position: fixed; bottom: 0; left: 0; width: 100%;\n" +
"  background: rgba(15, 23, 42, 0.95);\n" +
"  backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);\n" +
"  border-top: 1px solid rgba(255, 255, 255, 0.1);\n" +
"  padding: 1rem 0; z-index: 9999;\n" +
"  transform: translateY(100%); transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);\n" +
"  box-shadow: 0 -10px 30px rgba(0,0,0,0.3);\n" +
"}\n" +
".sticky-bar.visible { transform: translateY(0); }\n" +
".sticky-bar-inner { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; }\n" +
".sticky-info { display: flex; flex-direction: column; }\n" +
".sticky-info strong { color: #fff; font-size: 1.1rem; }\n" +
".sticky-info span { color: var(--text-muted); font-size: 0.9rem; }\n" +
".sticky-actions { display: flex; gap: 1rem; }\n" +
"@media (max-width: 600px) {\n" +
"  .sticky-bar-inner { flex-direction: column; text-align: center; }\n" +
"  .sticky-info { align-items: center; }\n" +
"}\n\n" +
"/* --- Before/After Slider --- */\n" +
".ba-container {\n" +
"  position: relative; width: 100%; max-width: 800px; margin: 3rem auto;\n" +
"  border-radius: var(--radius-lg); overflow: hidden; box-shadow: var(--shadow-xl); aspect-ratio: 16/9;\n" +
"}\n" +
".ba-image { position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; }\n" +
".ba-before { z-index: 2; clip-path: polygon(0 0, 50% 0, 50% 100%, 0 100%); }\n" +
".ba-after { z-index: 1; }\n" +
".ba-slider { position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 4; opacity: 0; cursor: ew-resize; }\n" +
".ba-slider-line {\n" +
"  position: absolute; top: 0; bottom: 0; left: 50%; width: 4px; background: white;\n" +
"  z-index: 3; pointer-events: none; transform: translateX(-50%); box-shadow: 0 0 10px rgba(0,0,0,0.5);\n" +
"}\n" +
".ba-slider-btn {\n" +
"  position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);\n" +
"  width: 40px; height: 40px; background: white; border-radius: 50%; display: flex;\n" +
"  align-items: center; justify-content: center; color: var(--primary);\n" +
"  box-shadow: 0 0 10px rgba(0,0,0,0.5); z-index: 3; pointer-events: none; font-size: 1.2rem;\n" +
"}\n" +
".ba-label {\n" +
"  position: absolute; top: 1rem; padding: 0.5rem 1rem; background: rgba(0,0,0,0.6);\n" +
"  color: white; border-radius: 4px; font-weight: bold; z-index: 3; text-transform: uppercase; font-size: 0.8rem;\n" +
"}\n" +
".ba-label-before { left: 1rem; }\n" +
".ba-label-after { right: 1rem; }\n";
  fs.writeFileSync(cssPath, cssContent, 'utf8');
}


/* ============================
   3. UPDATE HTML FILES
   ============================ */

const stickyHTML = "    <!-- Sticky Booking Bar -->\n" +
"    <div id=\"sticky-booking-bar\" class=\"sticky-bar\">\n" +
"      <div class=\"container sticky-bar-inner\">\n" +
"        <div class=\"sticky-info\">\n" +
"          <strong>Ready to start your adventure?</strong>\n" +
"          <span>Secure your spot today or contact us for details.</span>\n" +
"        </div>\n" +
"        <div class=\"sticky-actions\">\n" +
"          <a href=\"tel:204-555-0199\" class=\"btn btn-outline btn-sm\"><i class=\"fas fa-phone\"></i> 204-555-0199</a>\n" +
"          <a href=\"contact.html\" class=\"btn btn-primary btn-sm\">Book Now</a>\n" +
"        </div>\n" +
"      </div>\n" +
"    </div>\n" +
"</body>";

// Inject into index.html
const indexPath = path.join(dir, 'index.html');
let indexHTML = fs.readFileSync(indexPath, 'utf8');
if (!indexHTML.includes('sticky-booking-bar')) {
  indexHTML = indexHTML.replace('</body>', stickyHTML);
  fs.writeFileSync(indexPath, indexHTML, 'utf8');
}

// Inject into open-water.html
const owPath = path.join(dir, 'open-water.html');
let owHTML = fs.readFileSync(owPath, 'utf8');
if (!owHTML.includes('sticky-booking-bar')) {
  owHTML = owHTML.replace('</body>', stickyHTML);
  fs.writeFileSync(owPath, owHTML, 'utf8');
}

// Inject Slider into service.html
const servicePath = path.join(dir, 'service.html');
let serviceHTML = fs.readFileSync(servicePath, 'utf8');
if (!serviceHTML.includes('ba-container')) {
  const baSliderHTML = "      <!-- BEFORE/AFTER SLIDER -->\n" +
"      <div class=\"ba-container reveal\">\n" +
"        <img src=\"Pictures/regulator_before.png\" alt=\"Before Service\" class=\"ba-image ba-before\" id=\"ba-before-image\">\n" +
"        <img src=\"Pictures/regulator_after.png\" alt=\"After Service\" class=\"ba-image ba-after\">\n" +
"        <div class=\"ba-slider-line\" id=\"ba-slider-line\"></div>\n" +
"        <div class=\"ba-slider-btn\" id=\"ba-slider-btn\"><i class=\"fas fa-arrows-alt-h\"></i></div>\n" +
"        <div class=\"ba-label ba-label-before\">Before</div>\n" +
"        <div class=\"ba-label ba-label-after\">After</div>\n" +
"        <input type=\"range\" min=\"0\" max=\"100\" value=\"50\" class=\"ba-slider\" id=\"ba-slider\">\n" +
"      </div>\n";

  const targetRegex = /<section class="section reveal">\s*<div class="container">\s*<div class="split-card">/;
  const replacement = "<section class=\"section reveal\">\n" +
"      <div class=\"container\">\n" +
"        <div class=\"text-center mb-4\">\n" +
"          <h2>The Underworld <span class=\"text-gradient\">Difference</span></h2>\n" +
"          <p class=\"section-subtitle\" style=\"margin:0 auto\">Slide to see the transformation from a neglected, heavily corroded regulator to a factory-clean life support system.</p>\n" +
"        </div>\n" +
        baSliderHTML +
"        <div class=\"split-card\" style=\"margin-top:4rem;\">";

  serviceHTML = serviceHTML.replace(targetRegex, replacement);
  fs.writeFileSync(servicePath, serviceHTML, 'utf8');
}

console.log("All features applied successfully.");
