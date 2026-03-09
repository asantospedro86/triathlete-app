import { useState, useEffect } from "react";

const ACCENT = "#00E5FF";
const SESSIONS = [
  {
    day: "MON", label: "Strength A", title: "Hips, Glutes & Lower Back",
    duration: "20 min", color: "#FF6B35", icon: "🏋️",
    tip: "Sitting weakens glutes and tightens hip flexors — the root cause of most lower back and knee pain in triathletes. This session targets those imbalances directly.",
    blocks: [
      { name: "Warm-Up", exercises: [
        { name: "Hip Circles", sets: "1", reps: "10 reps/side", focus: "Hip mobility", desc: "Stand tall, hands on hips. Draw large slow circles with your hips — 10 forward then 10 backward each side.", video: "hip+circles+exercise+tutorial" },
        { name: "Cat-Cow", sets: "1", reps: "10 reps", focus: "Lumbar spine", desc: "On hands and knees. Inhale — arch your back and lift head (cow). Exhale — round spine up and tuck chin (cat).", video: "cat+cow+stretch+tutorial" },
        { name: "Glute Bridge Hold", sets: "1", reps: "30 sec", focus: "Glute activation", desc: "Lie on back, knees bent, feet flat. Press heels into floor, squeeze glutes and lift hips until body forms a straight line. Hold.", video: "glute+bridge+hold+exercise+tutorial" },
      ]},
      { name: "Main Work", exercises: [
        { name: "Single-Leg Glute Bridge", sets: "3", reps: "12 reps/side", focus: "Glute strength", desc: "Lie on back, one leg extended. Drive through the grounded heel, squeeze glute and lift hips high. Lower slowly.", video: "single+leg+glute+bridge+tutorial" },
        { name: "Lateral Band Walk", sets: "3", reps: "15 steps/side", focus: "Hip abductors", desc: "Band around ankles, slight squat position. Step sideways keeping tension on the band — don't let feet come together.", video: "lateral+band+walk+exercise+tutorial" },
        { name: "Romanian Deadlift", sets: "3", reps: "10 reps", focus: "Hamstrings & lower back", desc: "Bodyweight. Hinge at hips, chest proud, slight knee bend. Feel the stretch in hamstrings, then drive hips forward to stand.", video: "bodyweight+romanian+deadlift+tutorial" },
        { name: "Fire Hydrant", sets: "3", reps: "12 reps/side", focus: "Glute medius", desc: "On hands and knees. Keeping knee bent at 90°, lift leg out to the side like a dog at a fire hydrant. Squeeze glute at top.", video: "fire+hydrant+exercise+glute+tutorial" },
        { name: "Bird-Dog", sets: "3", reps: "10 reps/side", focus: "Core & lower back", desc: "On hands and knees. Extend opposite arm and leg simultaneously, keep hips level. Pause 2 seconds, return slowly.", video: "bird+dog+exercise+core+tutorial" },
      ]},
      { name: "Cool-Down", exercises: [
        { name: "Pigeon Pose", sets: "1", reps: "60 sec/side", focus: "Hip flexors & glutes", desc: "From plank, bring one shin forward parallel to hands. Lower hips toward floor. Breathe deeply into the stretch.", video: "pigeon+pose+stretch+tutorial" },
        { name: "Supine Spinal Twist", sets: "1", reps: "45 sec/side", focus: "Lower back", desc: "Lie on back, bring one knee across body. Extend arms out in a T. Let gravity gently rotate your spine.", video: "supine+spinal+twist+stretch+tutorial" },
        { name: "Child's Pose", sets: "1", reps: "60 sec", focus: "Hips & spine", desc: "Kneel, sit hips back toward heels, arms stretched forward, forehead to floor. Breathe into lower back.", video: "child's+pose+yoga+stretch+tutorial" },
      ]},
    ]
  },
  {
    day: "TUE", label: "Mobility", title: "Hip Flexors & Thoracic Spine",
    duration: "15 min", color: "#7B2FBE", icon: "🤸",
    tip: "Hours in aero position crush the thoracic spine and tighten hip flexors. This session undoes that damage and restores full range of motion for swim, bike, and run.",
    blocks: [
      { name: "Hip Flexor Series", exercises: [
        { name: "Low Lunge / Couch Stretch", sets: "1", reps: "90 sec/side", focus: "Hip flexors", desc: "Kneel on one knee, back foot against wall if possible. Drive hips forward and squeeze rear glute to intensify the stretch.", video: "couch+stretch+hip+flexor+tutorial" },
        { name: "Thomas Stretch", sets: "1", reps: "60 sec/side", focus: "Iliopsoas", desc: "Lie on edge of table or bench. Hold one knee to chest while the other leg hangs freely. Feel the deep hip flexor stretch.", video: "thomas+stretch+hip+flexor+exercise" },
        { name: "Kneeling Hip Flexor Reach", sets: "1", reps: "45 sec/side", focus: "Hip flexor + rotation", desc: "In a half-kneeling position. Reach the arm of the kneeling side up and rotate gently away to open the hip flexor.", video: "kneeling+hip+flexor+stretch+rotation" },
      ]},
      { name: "Thoracic Spine & Shoulders", exercises: [
        { name: "Thoracic Extension Foam Roller", sets: "1", reps: "90 sec", focus: "Upper back mobility", desc: "Place foam roller horizontally across mid-back. Support head with hands and gently extend over the roller. Move inch by inch up the spine.", video: "thoracic+extension+foam+roller+tutorial" },
        { name: "Thread the Needle", sets: "1", reps: "10 reps/side", focus: "Thoracic rotation", desc: "On hands and knees. Slide one arm under your body and rotate thoracic spine. Follow with your eyes. Return and repeat.", video: "thread+the+needle+stretch+thoracic+tutorial" },
        { name: "Wall Angels", sets: "2", reps: "10 reps", focus: "Shoulder mobility & posture", desc: "Stand against wall, flatten lower back. Arms in goalpost position. Slide arms slowly overhead keeping contact with wall throughout.", video: "wall+angels+exercise+posture+tutorial" },
        { name: "Doorway Chest Opener", sets: "1", reps: "60 sec/side", focus: "Pec stretch & posture", desc: "Stand in doorframe, forearm on frame at 90°. Step through gently until you feel stretch across chest and front shoulder.", video: "doorway+chest+stretch+pec+opener+tutorial" },
        { name: "Neck Side Stretch", sets: "1", reps: "30 sec each side", focus: "Cervical tension", desc: "Sit tall. Drop ear toward shoulder and breathe. No pulling — just let gravity do the work. Reset between sides.", video: "neck+side+stretch+cervical+tension+tutorial" },
      ]},
    ]
  },
  {
    day: "WED", label: "Strength B", title: "Knees, ITB & Posture",
    duration: "20 min", color: "#00B4A0", icon: "💪",
    tip: "Weak glute meds and tight IT bands are the #1 cause of knee pain in triathletes. This session builds the stabilizers that protect your knees and corrects forward-head posture.",
    blocks: [
      { name: "Warm-Up", exercises: [
        { name: "Leg Swings", sets: "1", reps: "10 reps/side", focus: "Dynamic hip warm-up", desc: "Hold wall for support. Swing leg forward and back, then side to side. Keep swing controlled — not forced.", video: "leg+swings+dynamic+warm+up+tutorial" },
        { name: "Clamshell", sets: "1", reps: "12 reps/side", focus: "Glute med activation", desc: "Lie on side, knees bent at 45°. Keeping feet together, rotate top knee up like a clamshell opening. Lower slowly.", video: "clamshell+exercise+glute+med+tutorial" },
        { name: "Knee Circles", sets: "1", reps: "10 reps/side", focus: "Knee joint mobility", desc: "Stand with slight bend in knee. Place hands on knee and draw slow circles, mobilizing the joint in all directions.", video: "knee+circles+mobility+exercise+tutorial" },
      ]},
      { name: "Main Work", exercises: [
        { name: "Step-Up Controlled", sets: "3", reps: "10 reps/side", focus: "Knee tracking & stability", desc: "Use a step or chair. Step up slowly, focus on driving through heel. Control the descent — don't just drop down.", video: "step+up+exercise+knee+stability+tutorial" },
        { name: "Wall Sit", sets: "3", reps: "30–45 sec", focus: "Quad endurance", desc: "Back flat against wall, feet out in front, thighs parallel to floor. Hold and breathe. Fight the burn.", video: "wall+sit+quad+endurance+exercise+tutorial" },
        { name: "Clamshell with Band", sets: "3", reps: "15 reps/side", focus: "Glute medius & ITB", desc: "Add resistance band just above knees. Same clamshell movement but push against band. Feel the glute med working.", video: "clamshell+resistance+band+ITB+tutorial" },
        { name: "Side-Lying Hip Abduction", sets: "3", reps: "15 reps/side", focus: "IT band support", desc: "Lie on side, bottom knee slightly bent. Lift top leg straight up, pause at top. Lower with control. Don't let hip roll back.", video: "side+lying+hip+abduction+exercise+tutorial" },
        { name: "Prone Y-T-W Raise", sets: "3", reps: "8 reps each", focus: "Scapular stability & posture", desc: "Lie face down. Arms make Y, T, and W shapes — lifting slightly off ground each time. Tiny movement, big burn.", video: "prone+YTW+raise+scapular+stability+tutorial" },
      ]},
      { name: "ITB & Quad Stretch", exercises: [
        { name: "Standing IT Band Stretch", sets: "1", reps: "60 sec/side", focus: "IT band", desc: "Cross one foot behind the other, lean sideways away from the back foot. Feel the stretch along the outer thigh.", video: "IT+band+stretch+standing+tutorial" },
        { name: "Standing Quad Stretch", sets: "1", reps: "45 sec/side", focus: "Quads", desc: "Stand on one leg, grab ankle behind you. Keep knees together, stand tall. Pull gently until you feel quad stretch.", video: "standing+quad+stretch+exercise+tutorial" },
        { name: "Figure-4 Stretch", sets: "1", reps: "60 sec/side", focus: "Glutes & hip rotators", desc: "Lie on back, cross ankle over opposite knee in a figure-4. Pull the uncrossed leg toward chest to deepen stretch.", video: "figure+4+piriformis+stretch+tutorial" },
      ]},
    ]
  },
  {
    day: "THU", label: "Roll & Release", title: "Full Body Recovery",
    duration: "15 min", color: "#2ECC71", icon: "🔄",
    tip: "Roll & Release sessions break up adhesions, reduce muscle tone, and accelerate recovery between hard training days. Spend 60–90 seconds per area — pause on tender spots.",
    blocks: [
      { name: "Foam Rolling Protocol", exercises: [
        { name: "Foam Roll Calves", sets: "1", reps: "90 sec/side", focus: "Recovery", desc: "Sit with roller under lower leg. Use hands to lift hips and roll from ankle to just below knee. Rotate leg in and out.", video: "foam+roll+calves+technique+tutorial" },
        { name: "Foam Roll Hamstrings", sets: "1", reps: "90 sec/side", focus: "Recovery", desc: "Roller under thighs. Lift hips and roll from glutes to just above knee. Add rotation to hit all angles of the hamstring.", video: "foam+roll+hamstrings+technique+tutorial" },
        { name: "Foam Roll IT Band", sets: "1", reps: "90 sec/side", focus: "ITB tension release", desc: "Side lying, roller on outer thigh. This may be tender — that's normal. Roll slowly, pause on sore spots and breathe into them.", video: "foam+roll+IT+band+outer+thigh+tutorial" },
        { name: "Foam Roll Glutes", sets: "1", reps: "90 sec/side", focus: "Hip recovery", desc: "Sit on roller, cross ankle over knee. Shift weight to the crossed side. Roll the deep glute and piriformis area.", video: "foam+roll+glutes+piriformis+tutorial" },
        { name: "Foam Roll Thoracic Spine", sets: "1", reps: "90 sec", focus: "Posture & aero recovery", desc: "Roller horizontal across mid-back. Support head, let spine gently extend. Move roller 1 inch at a time up the back.", video: "foam+roll+thoracic+spine+upper+back+tutorial" },
        { name: "Foam Roll Lats", sets: "1", reps: "60 sec/side", focus: "Swim recovery", desc: "Side lying, roller under armpit area. Arm extended overhead. Roll from armpit to mid-back along the lat.", video: "foam+roll+lats+side+lying+tutorial" },
        { name: "Tennis Ball Pec Release", sets: "1", reps: "60 sec/side", focus: "Posture reset", desc: "Place tennis ball between chest and wall. Lean in and find a tender spot. Hold and breathe, let the pec release.", video: "tennis+ball+pec+chest+release+tutorial" },
      ]},
    ]
  },
  {
    day: "FRI", label: "Strength C", title: "Shoulders, Core & Stability",
    duration: "20 min", color: "#F39C12", icon: "🏊",
    tip: "Swim performance and aero endurance both demand shoulder stability and a rock-solid core. This session also addresses the rotator cuff work triathletes almost always neglect.",
    blocks: [
      { name: "Warm-Up", exercises: [
        { name: "Arm Circles", sets: "1", reps: "10 reps/direction", focus: "Shoulder warm-up", desc: "Arms extended wide. Small to large circles forward, then backward. Warm up the shoulder joint fully before loading.", video: "arm+circles+shoulder+warm+up+exercise" },
        { name: "Scapular Push-Ups", sets: "1", reps: "10 reps", focus: "Scapula activation", desc: "In plank position, keep arms straight. Squeeze shoulder blades together (lower) then push them apart (raise). No arm bending.", video: "scapular+push+ups+exercise+tutorial" },
        { name: "Dead Bug", sets: "1", reps: "8 reps/side", focus: "Core activation", desc: "Lie on back, arms up, knees bent 90°. Slowly lower opposite arm and leg toward floor. Lower back stays pressed down.", video: "dead+bug+exercise+core+tutorial" },
      ]},
      { name: "Main Work", exercises: [
        { name: "Push-Up with Rotation", sets: "3", reps: "8 reps/side", focus: "Chest, core & rotation", desc: "Do a push-up. At the top, rotate into a side plank, arm pointing up. Return. Alternate sides each rep.", video: "push+up+with+rotation+exercise+tutorial" },
        { name: "Band Pull-Apart", sets: "3", reps: "15 reps", focus: "Rear delts & posture", desc: "Hold band at shoulder height, arms straight. Pull apart until arms are wide, squeezing shoulder blades. Control the return.", video: "band+pull+apart+rear+delt+posture+tutorial" },
        { name: "External Rotation with Band", sets: "3", reps: "15 reps/side", focus: "Rotator cuff", desc: "Band attached at elbow height. Elbow at 90°, tucked to side. Rotate forearm outward against resistance. Slow and controlled.", video: "external+rotation+band+rotator+cuff+exercise" },
        { name: "Plank with Shoulder Taps", sets: "3", reps: "30 sec", focus: "Core stability", desc: "High plank position. Tap opposite shoulder with one hand while resisting rotation through your core. Keep hips level.", video: "plank+shoulder+taps+core+stability+tutorial" },
        { name: "Superman Hold", sets: "3", reps: "10 × 3 sec holds", focus: "Lower back & glutes", desc: "Lie face down, arms extended. Simultaneously lift arms, chest, and legs off floor. Squeeze glutes. Hold 3 sec, lower.", video: "superman+hold+exercise+lower+back+tutorial" },
        { name: "Side Plank", sets: "3", reps: "30 sec/side", focus: "Lateral core", desc: "Forearm on floor, body in a straight line. Stack feet or stagger for easier option. Drive hip up, don't sag.", video: "side+plank+exercise+tutorial+proper+form" },
      ]},
      { name: "Cool-Down", exercises: [
        { name: "Cross-Body Shoulder Stretch", sets: "1", reps: "45 sec/side", focus: "Posterior shoulder", desc: "Pull one arm across chest with the other. Feel stretch in the back of the shoulder. Essential for swim recovery.", video: "cross+body+shoulder+stretch+tutorial" },
        { name: "Lat Stretch Doorframe", sets: "1", reps: "45 sec/side", focus: "Lats & swim muscles", desc: "Hold doorframe overhead, lean body away. Bend slightly sideways to feel the lat release down the side of your back.", video: "lat+stretch+doorframe+side+bend+tutorial" },
        { name: "Chest Opener Stretch", sets: "1", reps: "60 sec", focus: "Posture & pecs", desc: "Clasp hands behind back, squeeze shoulder blades together, lift chest. Open up everything that gets compressed in aero position.", video: "chest+opener+stretch+posture+tutorial" },
      ]},
    ]
  },
  {
    day: "SAT", label: "Injury Prevention", title: "Full Prehab Circuit",
    duration: "20 min", color: "#E91E63", icon: "🛡️",
    tip: "Prehab is proactive rehab. This circuit systematically addresses every triathlete injury zone in one session. 2 rounds — 30 sec rest between exercises, 90 sec between rounds.",
    blocks: [
      { name: "Circuit — 2 Rounds", exercises: [
        { name: "Clamshell", sets: "2", reps: "15 reps/side", focus: "ITB & glute med", desc: "Lie on side, knees bent at 45°. Keeping feet together, rotate top knee up. Lower slowly. Feel it in the outer hip.", video: "clamshell+exercise+glute+med+tutorial" },
        { name: "Hip 90-90 Switch", sets: "2", reps: "8 reps/side", focus: "Hip internal rotation", desc: "Sit with both legs in 90° position. Rotate both legs simultaneously to switch sides. Work on keeping both knees toward the floor.", video: "hip+90+90+stretch+mobility+tutorial" },
        { name: "Nordic Hamstring Curl", sets: "2", reps: "6 reps", focus: "Knee & hamstring", desc: "Kneel, feet anchored. Slowly lower your body forward using hamstrings as brakes. Catch yourself with hands, push back up.", video: "nordic+hamstring+curl+eccentric+tutorial" },
        { name: "Glute Bridge March", sets: "2", reps: "12 reps/side", focus: "Glutes & lower back", desc: "In a glute bridge position, lift one foot off the floor alternately as if marching. Keep hips perfectly level throughout.", video: "glute+bridge+march+exercise+tutorial" },
        { name: "Prone T-Raise", sets: "2", reps: "12 reps", focus: "Shoulder & posture", desc: "Lie face down, arms in a T shape. Lift arms just off the floor, squeezing shoulder blades together. Thumbs point up.", video: "prone+T+raise+shoulder+posture+exercise" },
        { name: "Wall Angel Slides", sets: "2", reps: "10 reps", focus: "Thoracic & shoulders", desc: "Back flat to wall. Arms in goalpost shape. Slide arms overhead keeping wrists, elbows, and back all in contact with wall.", video: "wall+angels+exercise+posture+tutorial" },
        { name: "Lateral Band Walk", sets: "2", reps: "15 steps/side", focus: "Hip abductors & knee", desc: "Band around ankles, slight squat position. Step sideways maintaining tension in band. Don't let feet come together.", video: "lateral+band+walk+exercise+tutorial" },
        { name: "Dead Bug", sets: "2", reps: "8 reps/side", focus: "Core & lower back", desc: "Lie on back, arms up, knees bent at 90°. Extend opposite arm and leg toward floor. Keep lower back pressed flat down.", video: "dead+bug+exercise+core+tutorial" },
      ]},
    ]
  },
  {
    day: "SUN", label: "Rest Day", title: "Active Recovery",
    duration: "Optional", color: "#546E7A", icon: "😴",
    tip: "Rest is where adaptation happens. An easy 20-minute walk or gentle swim is perfect. Hydrate well, eat well, and mentally prep for the week ahead.",
    blocks: [
      { name: "Optional Activities", exercises: [
        { name: "Easy Walk", sets: "—", reps: "20–30 min", focus: "Active recovery", desc: "Easy pace, no structure. Just move gently. Great for flushing lactic acid and keeping muscles loose.", video: "active+recovery+walk+triathlon+tips" },
        { name: "Gentle Swim", sets: "—", reps: "20 min", focus: "Recovery & feel", desc: "No intensity, no sets. Just float and glide. Great for recovery and maintaining feel for the water.", video: "recovery+swim+easy+triathlon+tips" },
        { name: "Full Body Stretch Flow", sets: "—", reps: "15 min", focus: "Flexibility", desc: "Put on some music and move through gentle stretches. No forcing — just follow what your body needs today.", video: "full+body+stretch+flow+recovery+yoga" },
      ]},
    ]
  },
];

function VideoModal({ exercise, onClose }) {
  const url = `https://www.youtube.com/results?search_query=${exercise.video}`;
  useEffect(() => {
    const h = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);

  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.88)",
      zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: "16px"
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "#111827", borderRadius: "20px", width: "100%", maxWidth: "480px",
        border: "1px solid #1F2937", boxShadow: "0 30px 80px rgba(0,229,255,0.12)", overflow: "hidden"
      }}>
        <div style={{ background: "#0D1321", padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #1F2937" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#FF0000", boxShadow: "0 0 6px #FF0000" }} />
            <span style={{ color: ACCENT, fontWeight: 700, fontSize: "12px", letterSpacing: "0.1em", textTransform: "uppercase" }}>Exercise Tutorial</span>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#6B7280", cursor: "pointer", fontSize: "18px", lineHeight: 1 }}>✕</button>
        </div>
        <div style={{ padding: "20px" }}>
          <div style={{ fontSize: "20px", fontWeight: 900, color: "#F9FAFB", marginBottom: "14px", letterSpacing: "-0.02em" }}>{exercise.name}</div>
          <div style={{ background: "#1F2937", borderRadius: "12px", padding: "14px", marginBottom: "16px", borderLeft: `3px solid ${ACCENT}` }}>
            <div style={{ fontSize: "10px", color: ACCENT, fontWeight: 700, marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.12em" }}>How to do it</div>
            <div style={{ color: "#D1D5DB", lineHeight: 1.65, fontSize: "14px" }}>{exercise.desc}</div>
          </div>
          <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
            {[["Sets", exercise.sets], ["Reps", exercise.reps], ["Focus", exercise.focus]].map(([label, val]) => (
              <div key={label} style={{ flex: label === "Focus" ? 2 : 1, background: "#0D1321", borderRadius: "10px", padding: "10px 12px", textAlign: "center", border: "1px solid #1F2937" }}>
                <div style={{ color: "#4B5563", fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "4px" }}>{label}</div>
                <div style={{ color: "#F9FAFB", fontWeight: 700, fontSize: "13px" }}>{val}</div>
              </div>
            ))}
          </div>
          <a href={url} target="_blank" rel="noopener noreferrer"
            style={{
              display: "flex", alignItems: "center", justifyContent: "center", gap: "10px",
              background: "#FF0000", color: "#fff", borderRadius: "12px", padding: "14px",
              textDecoration: "none", fontWeight: 800, fontSize: "15px", letterSpacing: "0.02em"
            }}
          >
            <svg width="20" height="14" viewBox="0 0 20 14" fill="none">
              <rect width="20" height="14" rx="3" fill="#FF0000"/>
              <path d="M8 4.5L14 7L8 9.5V4.5Z" fill="white"/>
            </svg>
            Watch on YouTube
          </a>
          <div style={{ marginTop: "8px", textAlign: "center", color: "#374151", fontSize: "11px" }}>Opens YouTube search for this exact exercise</div>
        </div>
      </div>
    </div>
  );
}

function ExerciseCard({ exercise, color }) {
  const [expanded, setExpanded] = useState(false);
  const [done, setDone] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <>
      {videoOpen && <VideoModal exercise={exercise} onClose={() => setVideoOpen(false)} />}
      <div style={{
        background: done ? "#0D1F0D" : "#0D1321",
        border: `1px solid ${done ? "#14401A" : "#1A2234"}`,
        borderRadius: "12px", marginBottom: "6px", overflow: "hidden",
        transition: "all 0.2s", opacity: done ? 0.6 : 1
      }}>
        <div onClick={() => setExpanded(!expanded)} style={{
          display: "flex", alignItems: "center", gap: "10px",
          padding: "12px 14px", cursor: "pointer", userSelect: "none"
        }}>
          <button onClick={e => { e.stopPropagation(); setDone(!done); }} style={{
            width: "20px", height: "20px", borderRadius: "50%", flexShrink: 0,
            border: `2px solid ${done ? "#22C55E" : "#2D3748"}`,
            background: done ? "#22C55E" : "transparent",
            cursor: "pointer", display: "flex", alignItems: "center",
            justifyContent: "center", color: "#fff", fontSize: "11px", fontWeight: 700
          }}>{done ? "✓" : ""}</button>

          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ color: done ? "#4B5563" : "#E5E7EB", fontWeight: 700, fontSize: "14px", textDecoration: done ? "line-through" : "none" }}>
              {exercise.name}
            </div>
            <div style={{ fontSize: "11px", color: "#4B5563", marginTop: "2px" }}>
              {exercise.sets !== "—" && <span style={{ color, fontWeight: 600 }}>{exercise.sets} × </span>}
              {exercise.reps}
              <span style={{ margin: "0 4px", color: "#2D3748" }}>·</span>
              <span style={{ color: "#6B7280" }}>{exercise.focus}</span>
            </div>
          </div>

          <button onClick={e => { e.stopPropagation(); setVideoOpen(true); }}
            style={{
              background: "transparent", border: "1px solid #FF000066",
              color: "#FF4444", borderRadius: "7px", padding: "4px 9px",
              fontSize: "13px", cursor: "pointer", fontWeight: 800,
              transition: "all 0.15s", flexShrink: 0
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "#FF0000"; e.currentTarget.style.color = "#fff"; e.currentTarget.style.borderColor = "#FF0000"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#FF4444"; e.currentTarget.style.borderColor = "#FF000066"; }}
          >▶</button>

          <span style={{ color: "#2D3748", fontSize: "12px", transform: expanded ? "rotate(180deg)" : "none", transition: "transform 0.2s", flexShrink: 0 }}>▾</span>
        </div>

        {expanded && (
          <div style={{
            padding: "10px 14px 12px 44px", color: "#9CA3AF", fontSize: "13px",
            lineHeight: 1.65, borderTop: "1px solid #1A2234"
          }}>
            {exercise.desc}
          </div>
        )}
      </div>
    </>
  );
}

export default function App() {
  const [activeDay, setActiveDay] = useState(0);
  const session = SESSIONS[activeDay];
  const totalEx = session.blocks.reduce((a, b) => a + b.exercises.length, 0);

  return (
    <div style={{ minHeight: "100vh", background: "#080D18", fontFamily: "'Segoe UI', system-ui, sans-serif", color: "#F9FAFB" }}>

      {/* Sticky Header */}
      <div style={{
        background: "#080D18", borderBottom: "1px solid #0F1827",
        padding: "14px 16px 0", position: "sticky", top: 0, zIndex: 100
      }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
            <div style={{
              width: "34px", height: "34px", borderRadius: "9px",
              background: `linear-gradient(135deg, ${ACCENT}30, ${ACCENT}15)`,
              border: `1px solid ${ACCENT}40`,
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px"
            }}>🏊</div>
            <div>
              <div style={{ fontWeight: 900, fontSize: "15px", color: "#F9FAFB", letterSpacing: "0.04em" }}>DYNAMIC TRIATHLETE</div>
              <div style={{ fontSize: "10px", color: "#374151", letterSpacing: "0.1em" }}>INSPIRED PROGRAM • INTERMEDIATE</div>
            </div>
          </div>

          {/* Day pills */}
          <div style={{ display: "flex", gap: "3px", overflowX: "auto", paddingBottom: "1px" }}>
            {SESSIONS.map((s, i) => (
              <button key={i} onClick={() => setActiveDay(i)} style={{
                flex: "0 0 auto", padding: "7px 9px 9px",
                border: "none", background: "transparent", cursor: "pointer",
                borderBottom: activeDay === i ? `2px solid ${s.color}` : "2px solid transparent",
                transition: "all 0.15s"
              }}>
                <div style={{ fontSize: "9px", color: activeDay === i ? s.color : "#374151", fontWeight: 700, letterSpacing: "0.08em" }}>{s.day}</div>
                <div style={{ fontSize: "10px", color: activeDay === i ? "#D1D5DB" : "#374151", fontWeight: 600, whiteSpace: "nowrap", marginTop: "1px" }}>{s.label}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: "600px", margin: "0 auto", padding: "16px" }}>

        {/* Session Card */}
        <div style={{
          background: `linear-gradient(135deg, ${session.color}14, ${session.color}06)`,
          border: `1px solid ${session.color}25`,
          borderRadius: "18px", padding: "18px", marginBottom: "16px"
        }}>
          <div style={{ fontSize: "28px", marginBottom: "6px" }}>{session.icon}</div>
          <div style={{ fontSize: "20px", fontWeight: 900, color: "#F9FAFB", letterSpacing: "-0.02em", lineHeight: 1.2, marginBottom: "8px" }}>{session.title}</div>
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "14px" }}>
            <span style={{ background: `${session.color}20`, color: session.color, borderRadius: "20px", padding: "3px 10px", fontSize: "11px", fontWeight: 700 }}>{session.duration}</span>
            <span style={{ background: "#0F1827", color: "#6B7280", borderRadius: "20px", padding: "3px 10px", fontSize: "11px", border: "1px solid #1A2234" }}>{totalEx} exercises</span>
            <span style={{ background: "#0F1827", color: "#6B7280", borderRadius: "20px", padding: "3px 10px", fontSize: "11px", border: "1px solid #1A2234" }}>Tap ▶ for video</span>
          </div>
          <div style={{
            background: "rgba(0,0,0,0.35)", borderRadius: "10px",
            padding: "12px 14px", fontSize: "12.5px", color: "#9CA3AF",
            lineHeight: 1.65, borderLeft: `3px solid ${session.color}`
          }}>{session.tip}</div>
        </div>

        {/* Blocks */}
        {session.blocks.map((block, bi) => (
          <div key={bi} style={{ marginBottom: "18px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
              <div style={{ height: "1px", flex: 1, background: "#0F1827" }} />
              <div style={{
                fontSize: "10px", color: session.color, fontWeight: 700,
                letterSpacing: "0.12em", textTransform: "uppercase",
                background: `${session.color}12`, padding: "3px 10px",
                borderRadius: "20px", border: `1px solid ${session.color}25`, whiteSpace: "nowrap"
              }}>{block.name}</div>
              <div style={{ height: "1px", flex: 1, background: "#0F1827" }} />
            </div>
            {block.exercises.map((ex, ei) => <ExerciseCard key={ei} exercise={ex} color={session.color} />)}
          </div>
        ))}

        {/* Next Day */}
        {activeDay < SESSIONS.length - 1 && (
          <div onClick={() => setActiveDay(activeDay + 1)} style={{
            background: "#0D1321", border: "1px solid #1A2234", borderRadius: "12px",
            padding: "14px 16px", marginBottom: "16px", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "space-between"
          }}
            onMouseEnter={e => e.currentTarget.style.borderColor = "#2D3748"}
            onMouseLeave={e => e.currentTarget.style.borderColor = "#1A2234"}
          >
            <div>
              <div style={{ fontSize: "10px", color: "#374151", textTransform: "uppercase", letterSpacing: "0.1em" }}>Next Session</div>
              <div style={{ color: "#D1D5DB", fontWeight: 700, fontSize: "14px", marginTop: "2px" }}>
                {SESSIONS[activeDay + 1].icon} {SESSIONS[activeDay + 1].day} — {SESSIONS[activeDay + 1].label}
              </div>
            </div>
            <span style={{ color: "#2D3748", fontSize: "18px" }}>→</span>
          </div>
        )}

        <div style={{ textAlign: "center", padding: "4px 0 24px", color: "#1F2937", fontSize: "11px" }}>
          Inspired by Dynamic Triathlete App • Tap ▶ on any exercise to watch a tutorial
        </div>
      </div>
    </div>
  );
}