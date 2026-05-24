const muscles = {
  triceps: {
    title: "Triceps",
    category: "Arms",
    summary: "Pressing and extension poses that train the back of the upper arm.",
    exercises: [
      {
        name: "Close-Grip Push-Up",
        level: "Beginner",
        equipment: "Bodyweight",
        home: true,
        pattern: "pushup",
        description: "A narrow hand position shifts the push-up toward the triceps while still using chest and core support.",
        cues: ["Hands under shoulders", "Elbows skim the ribs", "Lock out without shrugging"]
      },
      {
        name: "Bench Dip",
        level: "Beginner",
        equipment: "Bench",
        home: true,
        pattern: "dip",
        description: "A simple bodyweight extension pose that is easy to scale by bending or straightening the legs.",
        cues: ["Keep hips close to bench", "Lower until elbows bend deeply", "Press through the heel of the palm"]
      },
      {
        name: "Overhead Triceps Extension",
        level: "Intermediate",
        equipment: "Dumbbell",
        home: true,
        pattern: "overhead",
        description: "The long head of the triceps works hard when the arm is raised overhead.",
        cues: ["Ribs down", "Elbows point forward", "Stretch low, extend tall"]
      },
      {
        name: "Cable Rope Pressdown",
        level: "Intermediate",
        equipment: "Cable",
        home: false,
        pattern: "pressdown",
        description: "A controlled pressdown keeps tension on the triceps through the full range.",
        cues: ["Pin elbows to sides", "Split the rope at the bottom", "Return slowly"]
      }
    ]
  },
  biceps: {
    title: "Biceps",
    category: "Arms",
    summary: "Curling poses for arm flexion, elbow control, and a stronger pull.",
    exercises: [
      { name: "Standing Dumbbell Curl", level: "Beginner", equipment: "Dumbbells", home: true, pattern: "curl", description: "A classic curl that builds the main biceps movement.", cues: ["Tall posture", "Elbows stay still", "Squeeze at the top"] },
      { name: "Hammer Curl", level: "Beginner", equipment: "Dumbbells", home: true, pattern: "hammer", description: "Neutral-grip curls train biceps plus the forearm-supported brachialis.", cues: ["Thumbs up", "No swinging", "Lower with control"] },
      { name: "Incline Curl", level: "Intermediate", equipment: "Bench", home: false, pattern: "curl", description: "The shoulder extension gives the biceps a longer stretch.", cues: ["Arms hang back", "Curl without moving shoulder", "Pause low"] },
      { name: "Chin-Up Hold", level: "Advanced", equipment: "Bar", home: false, pattern: "pull", description: "A strong isometric pose that loads biceps with upper-back help.", cues: ["Palms face you", "Chest near bar", "Hold steady"] }
    ]
  },
  chest: {
    title: "Chest",
    category: "Upper body",
    summary: "Pressing poses for the pecs, front shoulders, and upper-body power.",
    exercises: [
      { name: "Push-Up", level: "Beginner", equipment: "Bodyweight", home: true, pattern: "pushup", description: "The most accessible chest builder, adjustable by hand height.", cues: ["Straight body line", "Hands below chest", "Press the floor away"] },
      { name: "Dumbbell Floor Press", level: "Beginner", equipment: "Dumbbells", home: true, pattern: "press", description: "A shoulder-friendly press with a clear bottom position.", cues: ["Elbows touch lightly", "Wrists stacked", "Drive up evenly"] },
      { name: "Bench Press", level: "Intermediate", equipment: "Barbell", home: false, pattern: "press", description: "A heavy pressing pose for overall chest strength.", cues: ["Shoulder blades tucked", "Feet planted", "Bar touches lower chest"] },
      { name: "Cable Fly", level: "Intermediate", equipment: "Cable", home: false, pattern: "fly", description: "A wide arc keeps the chest loaded while the arms sweep inward.", cues: ["Soft elbows", "Hug forward", "Stop before shoulders roll"] }
    ]
  },
  back: {
    title: "Back",
    category: "Upper body",
    summary: "Pulling poses for lats, upper back, posture, and shoulder balance.",
    exercises: [
      { name: "Band Row", level: "Beginner", equipment: "Band", home: true, pattern: "row", description: "A home-friendly row that teaches shoulder blade control.", cues: ["Pull elbows back", "Chest tall", "Pause with blades together"] },
      { name: "One-Arm Dumbbell Row", level: "Beginner", equipment: "Dumbbell", home: true, pattern: "row", description: "A stable row for each side of the back.", cues: ["Flat back", "Pull toward hip", "Do not twist"] },
      { name: "Lat Pulldown", level: "Intermediate", equipment: "Machine", home: false, pattern: "pull", description: "A vertical pull that targets the lats without needing full pull-up strength.", cues: ["Ribs down", "Elbows to pockets", "Control the stretch"] },
      { name: "Pull-Up", level: "Advanced", equipment: "Bar", home: false, pattern: "pull", description: "A demanding bodyweight pose for wide-back strength.", cues: ["Start from dead hang", "Lead with chest", "Lower fully"] }
    ]
  },
  shoulders: {
    title: "Shoulders",
    category: "Upper body",
    summary: "Pressing and raising poses for rounded, stable shoulders.",
    exercises: [
      { name: "Pike Push-Up", level: "Beginner", equipment: "Bodyweight", home: true, pattern: "pike", description: "A bodyweight overhead press pattern for home training.", cues: ["Hips high", "Head moves forward", "Press back to the start"] },
      { name: "Lateral Raise", level: "Beginner", equipment: "Dumbbells", home: true, pattern: "raise", description: "A clean side raise to train the middle delts.", cues: ["Soft elbows", "Lift to shoulder height", "Lead with elbows"] },
      { name: "Dumbbell Shoulder Press", level: "Intermediate", equipment: "Dumbbells", home: true, pattern: "overhead", description: "A vertical press that builds shoulder strength and stability.", cues: ["Brace core", "Forearms vertical", "Finish overhead"] },
      { name: "Face Pull", level: "Intermediate", equipment: "Cable", home: false, pattern: "pull", description: "A rear-delt and upper-back pose that supports shoulder health.", cues: ["Pull toward eyes", "Elbows high", "Rotate thumbs back"] }
    ]
  },
  forearms: {
    title: "Forearms",
    category: "Arms",
    summary: "Grip and wrist poses for stronger holds, carries, and curls.",
    exercises: [
      { name: "Farmer Carry", level: "Beginner", equipment: "Weights", home: true, pattern: "carry", description: "A loaded walk that trains grip without complicated setup.", cues: ["Stand tall", "Crush the handles", "Walk slowly"] },
      { name: "Wrist Curl", level: "Beginner", equipment: "Dumbbell", home: true, pattern: "curl", description: "A small wrist flexion pose for direct forearm work.", cues: ["Forearm supported", "Move only the wrist", "Use light weight"] },
      { name: "Reverse Curl", level: "Intermediate", equipment: "Barbell", home: false, pattern: "hammer", description: "An overhand curl that emphasizes the top of the forearm.", cues: ["Knuckles up", "Elbows still", "Lower slowly"] },
      { name: "Dead Hang", level: "Intermediate", equipment: "Bar", home: false, pattern: "pull", description: "A simple hanging pose that builds grip endurance.", cues: ["Full hand around bar", "Shoulders active", "Breathe calmly"] }
    ]
  },
  abs: {
    title: "Abs",
    category: "Core",
    summary: "Bracing, curling, and anti-extension poses for a stronger center.",
    exercises: [
      { name: "Dead Bug", level: "Beginner", equipment: "Bodyweight", home: true, pattern: "floor", description: "A core control pose that teaches ribs-down bracing.", cues: ["Low back heavy", "Move opposite limbs", "Exhale as you reach"] },
      { name: "Plank", level: "Beginner", equipment: "Bodyweight", home: true, pattern: "pushup", description: "A straight-line hold for total core tension.", cues: ["Elbows under shoulders", "Squeeze glutes", "Look down"] },
      { name: "Hanging Knee Raise", level: "Intermediate", equipment: "Bar", home: false, pattern: "pull", description: "A hanging flexion pose for lower-ab control.", cues: ["No swinging", "Curl pelvis upward", "Lower slowly"] },
      { name: "Ab Wheel Rollout", level: "Advanced", equipment: "Wheel", home: true, pattern: "rollout", description: "A high-tension anti-extension pose for advanced core strength.", cues: ["Brace before rolling", "Hips follow shoulders", "Stop before back arches"] }
    ]
  },
  quads: {
    title: "Quads",
    category: "Legs",
    summary: "Squatting and knee-extension poses for the front of the thighs.",
    exercises: [
      { name: "Goblet Squat", level: "Beginner", equipment: "Dumbbell", home: true, pattern: "squat", description: "A front-loaded squat that keeps the torso upright.", cues: ["Knees track toes", "Chest proud", "Drive through midfoot"] },
      { name: "Step-Up", level: "Beginner", equipment: "Box", home: true, pattern: "step", description: "A single-leg pose that trains knee drive and balance.", cues: ["Whole foot on box", "Stand tall", "Lower quietly"] },
      { name: "Front Squat", level: "Intermediate", equipment: "Barbell", home: false, pattern: "squat", description: "An upright squat variation with high quad demand.", cues: ["Elbows high", "Sit between heels", "Brace hard"] },
      { name: "Leg Extension", level: "Intermediate", equipment: "Machine", home: false, pattern: "extension", description: "A direct quad pose with a clear squeeze at the top.", cues: ["Back against pad", "Lift smoothly", "Pause at lockout"] }
    ]
  },
  hamstrings: {
    title: "Hamstrings",
    category: "Legs",
    summary: "Hinge and curl poses for the back of the thighs.",
    exercises: [
      { name: "Hip Hinge Drill", level: "Beginner", equipment: "Bodyweight", home: true, pattern: "hinge", description: "A simple pose for learning hamstring-loaded movement.", cues: ["Push hips back", "Soft knees", "Long spine"] },
      { name: "Romanian Deadlift", level: "Intermediate", equipment: "Dumbbells", home: true, pattern: "hinge", description: "A loaded hinge with a strong hamstring stretch.", cues: ["Weights close", "Hips travel back", "Stand by squeezing glutes"] },
      { name: "Stability Ball Curl", level: "Intermediate", equipment: "Ball", home: true, pattern: "curl", description: "A home-friendly hamstring curl with core tension.", cues: ["Hips lifted", "Pull heels in", "Control out"] },
      { name: "Nordic Curl", level: "Advanced", equipment: "Anchor", home: false, pattern: "floor", description: "A very challenging eccentric pose for hamstring strength.", cues: ["Body stays long", "Lower slowly", "Catch with hands"] }
    ]
  },
  glutes: {
    title: "Glutes",
    category: "Legs",
    summary: "Hip-extension poses for power, posture, and lower-body shape.",
    exercises: [
      { name: "Glute Bridge", level: "Beginner", equipment: "Bodyweight", home: true, pattern: "bridge", description: "A floor pose that teaches hip extension without back arching.", cues: ["Feet close to hips", "Ribs down", "Squeeze at the top"] },
      { name: "Reverse Lunge", level: "Beginner", equipment: "Bodyweight", home: true, pattern: "lunge", description: "A smooth single-leg pose with glute and quad work.", cues: ["Step back softly", "Front heel heavy", "Stand tall"] },
      { name: "Hip Thrust", level: "Intermediate", equipment: "Bench", home: false, pattern: "bridge", description: "A heavy glute pose with a strong top contraction.", cues: ["Chin tucked", "Shins vertical", "Full hip lockout"] },
      { name: "Bulgarian Split Squat", level: "Advanced", equipment: "Bench", home: true, pattern: "lunge", description: "A deep single-leg pose that loads glutes and quads.", cues: ["Long stance", "Drop straight down", "Drive through front foot"] }
    ]
  },
  calves: {
    title: "Calves",
    category: "Legs",
    summary: "Raise and stretch poses for lower-leg strength and ankle support.",
    exercises: [
      { name: "Standing Calf Raise", level: "Beginner", equipment: "Bodyweight", home: true, pattern: "raise", description: "A simple raise that can be done anywhere.", cues: ["Use full range", "Pause high", "Lower slowly"] },
      { name: "Single-Leg Calf Raise", level: "Intermediate", equipment: "Bodyweight", home: true, pattern: "raise", description: "A stronger version that reveals side-to-side differences.", cues: ["Hold support lightly", "Stay tall", "No bouncing"] },
      { name: "Seated Calf Raise", level: "Intermediate", equipment: "Machine", home: false, pattern: "extension", description: "A bent-knee calf pose that targets the soleus.", cues: ["Knees still", "Deep stretch", "Press through big toe"] },
      { name: "Loaded Carry on Toes", level: "Advanced", equipment: "Weights", home: true, pattern: "carry", description: "A calf and foot-strength finisher with posture work.", cues: ["Rise onto toes", "Small steps", "Keep ankles steady"] }
    ]
  }
};

const poseTemplates = {
  pushup: `<circle class="figure" cx="64" cy="34" r="14"/><path class="figure" d="M78 52 118 86 72 112 34 108"/><path class="figure" d="M74 112 46 146M34 108 20 142"/><path class="figure" d="M112 88 132 118"/>`,
  dip: `<circle class="figure" cx="78" cy="28" r="14"/><path class="figure" d="M76 44 72 96 106 116"/><path class="figure" d="M72 62 42 82M72 96 42 118"/><path class="figure" d="M106 116 128 152M106 116 74 154"/><path class="weight" d="M32 82h34M32 118h34"/>`,
  overhead: `<circle class="figure" cx="76" cy="36" r="14"/><path class="figure" d="M76 52v68M76 70 54 28M76 70l22-42M76 120 48 166M76 120l30 166"/><path class="weight" d="M44 22h64"/>`,
  pressdown: `<circle class="figure" cx="76" cy="34" r="14"/><path class="figure" d="M76 50v78M76 66 48 98M76 66l28 32M48 98l-4 38M104 98l4 38M76 128 52 170M76 128l24 42"/><path class="weight" d="M34 136h84"/>`,
  curl: `<circle class="figure" cx="76" cy="34" r="14"/><path class="figure" d="M76 50v76M76 70 48 108M76 70l28 38M48 108l20 18M104 108l-20 18M76 126 52 170M76 126l24 44"/><path class="weight" d="M61 130h14M77 130h14"/>`,
  hammer: `<circle class="figure" cx="76" cy="34" r="14"/><path class="figure" d="M76 50v76M76 70 50 104M76 70l26 34M50 104v26M102 104v26M76 126 52 170M76 126l24 44"/><path class="weight" d="M44 132h12M96 132h12"/>`,
  pull: `<circle class="figure" cx="76" cy="62" r="14"/><path class="figure" d="M76 78v66M76 90 42 42M76 90l34-48M76 144 52 184M76 144l24 40"/><path class="weight" d="M30 36h92"/>`,
  press: `<circle class="figure" cx="76" cy="52" r="14"/><path class="figure" d="M76 68v68M76 82 46 54M76 82l30-28M76 136 50 174M76 136l26 38"/><path class="weight" d="M34 48h24M94 48h24"/>`,
  fly: `<circle class="figure" cx="76" cy="52" r="14"/><path class="figure" d="M76 68v66M76 84 32 72M76 84l44-12M76 134 50 174M76 134l28 40"/><path class="weight" d="M24 72h16M112 72h16"/>`,
  row: `<circle class="figure" cx="58" cy="48" r="14"/><path class="figure" d="M70 60 104 100 72 134M100 100l32-8M72 134 54 176M72 134l36 34"/><path class="weight" d="M132 92h18"/>`,
  pike: `<circle class="figure" cx="48" cy="118" r="14"/><path class="figure" d="M62 110 100 72 130 130M62 126 30 150M130 130l20 42M100 72 112 36"/><path class="weight" d="M24 154h34"/>`,
  raise: `<circle class="figure" cx="76" cy="44" r="14"/><path class="figure" d="M76 60v72M76 78 34 78M76 78h42M76 132 52 174M76 132l24 42"/><path class="weight" d="M26 78h16M110 78h16"/>`,
  floor: `<circle class="figure" cx="52" cy="96" r="14"/><path class="figure" d="M66 100 116 108M88 104l-20-46M88 104l20-46M116 108l28 30M116 108l-22 34"/>`,
  rollout: `<circle class="figure" cx="54" cy="90" r="14"/><path class="figure" d="M68 98 112 118M112 118 140 118M112 118 86 150M68 98 46 132"/><circle class="weight" cx="146" cy="118" r="11"/>`,
  squat: `<circle class="figure" cx="78" cy="34" r="14"/><path class="figure" d="M78 50v58M78 68 48 86M78 68l28 18M78 108 50 142M78 108l34 22M50 142h34M112 130l24 36"/><path class="weight" d="M56 76h44"/>`,
  step: `<circle class="figure" cx="72" cy="34" r="14"/><path class="figure" d="M72 50v72M72 68 48 94M72 68l28 24M72 122 106 142M72 122 48 170M106 142h36"/><path class="weight" d="M96 150h56"/>`,
  extension: `<circle class="figure" cx="62" cy="56" r="14"/><path class="figure" d="M74 68 98 110M98 110 68 142M98 110l42 6M68 142h46"/><path class="weight" d="M138 116h18"/>`,
  hinge: `<circle class="figure" cx="62" cy="56" r="14"/><path class="figure" d="M74 68 116 102M116 102 88 144M116 102l34 38M76 80 48 110M76 80l32 14"/><path class="weight" d="M44 112h16M142 142h16"/>`,
  bridge: `<circle class="figure" cx="44" cy="112" r="14"/><path class="figure" d="M58 114 108 92 150 122M108 92l-18 40M150 122h22M58 114 36 142"/><path class="weight" d="M92 86h38"/>`,
  lunge: `<circle class="figure" cx="72" cy="34" r="14"/><path class="figure" d="M72 50v74M72 70 48 96M72 70l28 28M72 124 46 158M72 124l54 18M46 158h42M126 142l24 28"/><path class="weight" d="M42 98h16M92 100h16"/>`,
  carry: `<circle class="figure" cx="76" cy="34" r="14"/><path class="figure" d="M76 50v78M76 70 50 110M76 70l26 40M76 128 54 176M76 128l28 46"/><path class="weight" d="M40 122h22M92 122h22"/>`
};

const muscleList = document.querySelector("#muscleList");
const exerciseGrid = document.querySelector("#exerciseGrid");
const selectedCategory = document.querySelector("#selectedCategory");
const selectedTitle = document.querySelector("#selectedTitle");
const selectedSummary = document.querySelector("#selectedSummary");
const exerciseCount = document.querySelector("#exerciseCount");
const timeRange = document.querySelector("#timeRange");
const homeOnly = document.querySelector("#homeOnly");
const levelFilter = document.querySelector("#levelFilter");
let selectedMuscle = "triceps";
let selectedLevel = "all";

function titleCase(value) {
  return value.replace(/\b\w/g, letter => letter.toUpperCase());
}

function poseSvg(pattern) {
  return `<svg viewBox="0 0 176 200" aria-hidden="true">${poseTemplates[pattern] || poseTemplates.pushup}</svg>`;
}

function renderMuscleButtons() {
  muscleList.innerHTML = Object.keys(muscles)
    .map(key => `<button type="button" class="muscle-button" data-muscle="${key}">${muscles[key].title}</button>`)
    .join("");
}

function renderExercises() {
  const muscle = muscles[selectedMuscle];
  const filtered = muscle.exercises.filter(exercise => {
    const levelMatches = selectedLevel === "all" || exercise.level === selectedLevel;
    const homeMatches = !homeOnly.checked || exercise.home;
    return levelMatches && homeMatches;
  });

  selectedCategory.textContent = muscle.category;
  selectedTitle.textContent = muscle.title;
  selectedSummary.textContent = muscle.summary;
  exerciseCount.textContent = filtered.length;
  timeRange.textContent = filtered.length <= 2 ? "10-16" : filtered.length === 3 ? "14-22" : "18-28";

  document.querySelectorAll(".muscle-button").forEach(button => {
    button.classList.toggle("active", button.dataset.muscle === selectedMuscle);
  });
  document.querySelectorAll(".muscle-shape").forEach(shape => {
    shape.classList.toggle("active", shape.dataset.muscle === selectedMuscle);
  });

  if (!filtered.length) {
    exerciseGrid.innerHTML = `<div class="empty-state">No poses match this filter. Try another level or switch off home friendly.</div>`;
    return;
  }

  exerciseGrid.innerHTML = filtered.map(exercise => `
    <article class="exercise-card">
      <div class="pose-art">${poseSvg(exercise.pattern)}</div>
      <div class="card-content">
        <div class="card-meta">
          <span class="pill">${exercise.level}</span>
          <span class="pill equipment">${exercise.equipment}</span>
        </div>
        <h3>${exercise.name}</h3>
        <p>${exercise.description}</p>
        <ul class="cue-list">
          ${exercise.cues.map(cue => `<li>${cue}</li>`).join("")}
        </ul>
      </div>
    </article>
  `).join("");
}

renderMuscleButtons();
renderExercises();

muscleList.addEventListener("click", event => {
  const button = event.target.closest("[data-muscle]");
  if (!button) return;
  selectedMuscle = button.dataset.muscle;
  renderExercises();
});

document.querySelector(".body-map").addEventListener("click", event => {
  const shape = event.target.closest("[data-muscle]");
  if (!shape) return;
  selectedMuscle = shape.dataset.muscle;
  renderExercises();
});

levelFilter.addEventListener("click", event => {
  const button = event.target.closest("[data-level]");
  if (!button) return;
  selectedLevel = button.dataset.level;
  levelFilter.querySelectorAll("button").forEach(item => item.classList.toggle("active", item === button));
  renderExercises();
});

homeOnly.addEventListener("change", renderExercises);
