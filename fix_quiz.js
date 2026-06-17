const fs = require('fs');

const path = 'C:/Users/maksi/.gemini/antigravity/scratch/underworld-scuba/learn-to-dive.html';
let content = fs.readFileSync(path, 'utf8');

// Fix the butchered section
const badSection = /<div class="path-icon mb-2">🎓<\/div>\s*<div class="container">/;
const replacement = `<div class="path-icon mb-2">🎓</div>
              <h4>Instructor (IDC)</h4>
              <p>Teach the world to dive</p>
              <span class="tag tag-coral mt-1">$3,999</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== COURSE QUIZ ===== -->
    <section class="section section-dark reveal" id="course-quiz">
      <div class="container">
        <div class="text-center mb-4">
          <span class="section-label" style="justify-content:center">Interactive Guide</span>
          <h2>Find Your <span class="text-gradient">Perfect Course</span></h2>
          <p class="section-subtitle" style="margin:0 auto">Answer a few quick questions and we'll point you in the right direction.</p>
        </div>
        
        <div class="quiz-container card" id="quiz-app" style="max-width: 700px; margin: 0 auto; text-align: center; position: relative; overflow: hidden; min-height: 350px;">
          <!-- Step 1 -->
          <div class="quiz-step active" id="quiz-step-1" style="position: absolute; top: 0; left: 0; right: 0; padding: 2rem; transition: all 0.4s ease;">
            <div style="font-size:3rem; margin-bottom:1rem;">🤿</div>
            <h3 style="margin-bottom:2rem;">Have you ever scuba dived before?</h3>
            <div style="display:flex; gap:1rem; justify-content:center; flex-wrap:wrap;">
              <button class="btn btn-outline quiz-btn" data-next="result-ow">No, I'm completely new</button>
              <button class="btn btn-primary quiz-btn" data-next="step-2">Yes, I'm already certified</button>
            </div>
          </div>
          
          <!-- Step 2 -->
          <div class="quiz-step" id="quiz-step-2" style="position: absolute; top: 0; left: 100%; right: 0; padding: 2rem; transition: all 0.4s ease; opacity: 0; pointer-events: none;">
            <div style="font-size:3rem; margin-bottom:1rem;">📜</div>
            <h3 style="margin-bottom:2rem;">What is your current certification level?</h3>
            <div style="display:flex; gap:1rem; justify-content:center; flex-wrap:wrap;">
              <button class="btn btn-outline quiz-btn" data-next="step-3a">Open Water Diver</button>
              <button class="btn btn-outline quiz-btn" data-next="step-3b">Advanced Open Water</button>
              <button class="btn btn-outline quiz-btn" data-next="step-3c">Rescue Diver or higher</button>
            </div>
            <button class="btn btn-text mt-3 quiz-back" data-prev="step-1"><i class="fas fa-arrow-left"></i> Back</button>
          </div>

          <!-- Step 3a -->
          <div class="quiz-step" id="quiz-step-3a" style="position: absolute; top: 0; left: 100%; right: 0; padding: 2rem; transition: all 0.4s ease; opacity: 0; pointer-events: none;">
            <div style="font-size:3rem; margin-bottom:1rem;">🎯</div>
            <h3 style="margin-bottom:2rem;">What's your next goal?</h3>
            <div style="display:flex; gap:1rem; justify-content:center; flex-wrap:wrap;">
              <button class="btn btn-outline quiz-btn" data-next="result-aow">I want to dive deeper & explore more</button>
              <button class="btn btn-outline quiz-btn" data-next="result-spec">I want to learn a specific skill</button>
            </div>
            <button class="btn btn-text mt-3 quiz-back" data-prev="step-2"><i class="fas fa-arrow-left"></i> Back</button>
          </div>

          <!-- Step 3b -->
          <div class="quiz-step" id="quiz-step-3b" style="position: absolute; top: 0; left: 100%; right: 0; padding: 2rem; transition: all 0.4s ease; opacity: 0; pointer-events: none;">
            <div style="font-size:3rem; margin-bottom:1rem;">💪</div>
            <h3 style="margin-bottom:2rem;">What's your next goal?</h3>
            <div style="display:flex; gap:1rem; justify-content:center; flex-wrap:wrap;">
              <button class="btn btn-outline quiz-btn" data-next="result-rescue">I want to be a safer, more confident diver</button>
              <button class="btn btn-outline quiz-btn" data-next="result-spec">I want to master specific environments</button>
            </div>
            <button class="btn btn-text mt-3 quiz-back" data-prev="step-2"><i class="fas fa-arrow-left"></i> Back</button>
          </div>

          <!-- Step 3c -->
          <div class="quiz-step" id="quiz-step-3c" style="position: absolute; top: 0; left: 100%; right: 0; padding: 2rem; transition: all 0.4s ease; opacity: 0; pointer-events: none;">
            <div style="font-size:3rem; margin-bottom:1rem;">⭐</div>
            <h3 style="margin-bottom:2rem;">Ready to Go Pro?</h3>
            <div style="display:flex; gap:1rem; justify-content:center; flex-wrap:wrap;">
              <button class="btn btn-primary quiz-btn" data-next="result-dm">Yes! I want to turn my passion into a career</button>
              <button class="btn btn-outline quiz-btn" data-next="result-spec">Not yet, just want more fun diving</button>
            </div>
            <button class="btn btn-text mt-3 quiz-back" data-prev="step-2"><i class="fas fa-arrow-left"></i> Back</button>
          </div>

          <!-- Results -->
          <div class="quiz-step" id="quiz-result-ow" style="position: absolute; top: 0; left: 100%; right: 0; padding: 2rem; transition: all 0.4s ease; opacity: 0; pointer-events: none;">
            <span class="tag tag-aqua mb-2" style="display:inline-block;">Your Perfect Match</span>
            <h3 style="margin-bottom:1rem;font-size:2rem;">PADI Open Water Diver</h3>
            <p class="text-muted" style="margin-bottom:1.5rem;">Your passport to the underwater world. Learn to dive to 18 meters, master essential skills, and earn a card recognized everywhere.</p>
            <div style="display:flex; gap:1rem; justify-content:center;">
              <a href="open-water.html" class="btn btn-primary">Learn More <i class="fas fa-arrow-right"></i></a>
              <button class="btn btn-text quiz-restart"><i class="fas fa-redo"></i> Restart</button>
            </div>
          </div>

          <div class="quiz-step" id="quiz-result-aow" style="position: absolute; top: 0; left: 100%; right: 0; padding: 2rem; transition: all 0.4s ease; opacity: 0; pointer-events: none;">
            <span class="tag tag-caribbean mb-2" style="display:inline-block;">Your Perfect Match</span>
            <h3 style="margin-bottom:1rem;font-size:2rem;">Advanced Open Water</h3>
            <p class="text-muted" style="margin-bottom:1.5rem;">Level up your skills. Dive deeper (up to 30m), improve your navigation, and try 3 new adventure dives.</p>
            <div style="display:flex; gap:1rem; justify-content:center;">
              <a href="advanced-open-water.html" class="btn btn-primary">Learn More <i class="fas fa-arrow-right"></i></a>
              <button class="btn btn-text quiz-restart"><i class="fas fa-redo"></i> Restart</button>
            </div>
          </div>

          <div class="quiz-step" id="quiz-result-rescue" style="position: absolute; top: 0; left: 100%; right: 0; padding: 2rem; transition: all 0.4s ease; opacity: 0; pointer-events: none;">
            <span class="tag tag-gold mb-2" style="display:inline-block;">Your Perfect Match</span>
            <h3 style="margin-bottom:1rem;font-size:2rem;">PADI Rescue Diver</h3>
            <p class="text-muted" style="margin-bottom:1.5rem;">The most challenging, yet most rewarding course. Learn to manage emergencies and become the diver everyone trusts.</p>
            <div style="display:flex; gap:1rem; justify-content:center;">
              <a href="rescue-diver.html" class="btn btn-primary">Learn More <i class="fas fa-arrow-right"></i></a>
              <button class="btn btn-text quiz-restart"><i class="fas fa-redo"></i> Restart</button>
            </div>
          </div>

          <div class="quiz-step" id="quiz-result-spec" style="position: absolute; top: 0; left: 100%; right: 0; padding: 2rem; transition: all 0.4s ease; opacity: 0; pointer-events: none;">
            <span class="tag tag-coral mb-2" style="display:inline-block;">Your Perfect Match</span>
            <h3 style="margin-bottom:1rem;font-size:2rem;">PADI Specialty Courses</h3>
            <p class="text-muted" style="margin-bottom:1.5rem;">Master specific environments or skills. From Drysuit and Ice Diving to Underwater Photography.</p>
            <div style="display:flex; gap:1rem; justify-content:center;">
              <a href="specialty-courses.html" class="btn btn-primary">View Specialties <i class="fas fa-arrow-right"></i></a>
              <button class="btn btn-text quiz-restart"><i class="fas fa-redo"></i> Restart</button>
            </div>
          </div>

          <div class="quiz-step" id="quiz-result-dm" style="position: absolute; top: 0; left: 100%; right: 0; padding: 2rem; transition: all 0.4s ease; opacity: 0; pointer-events: none;">
            <span class="tag tag-coral mb-2" style="display:inline-block;background:var(--primary);color:white;padding:0.25rem 0.75rem;border-radius:100px;font-size:0.8rem;font-weight:600;text-transform:uppercase;letter-spacing:1px;">Your Perfect Match</span>
            <h3 style="margin-bottom:1rem;font-size:2rem;">PADI Divemaster</h3>
            <p class="text-muted" style="margin-bottom:1.5rem;">Your first professional rating. Turn your passion into a career and lead others underwater.</p>
            <div style="display:flex; gap:1rem; justify-content:center;">
              <a href="divemaster.html" class="btn btn-primary">Go Pro <i class="fas fa-arrow-right"></i></a>
              <button class="btn btn-text quiz-restart"><i class="fas fa-redo"></i> Restart</button>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- ===== COMPARISON TABLE ===== -->
    <section class="section reveal" id="compare">
      <div class="container">`;

content = content.replace(badSection, replacement);
fs.writeFileSync(path, content, 'utf8');
console.log("Restored missing HTML and added Quiz HTML structure.");
