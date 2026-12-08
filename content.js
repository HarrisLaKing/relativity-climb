// Relativity Climb: the questions. 11 rungs, easy to hard. Each rung: Tap (multiple choice),
// Work it (typed numeric answer, worked steps), Explain it (write, then compare to a model answer).
// Sources: OpenStax College Physics 2e ch. 28 and 34; OpenStax University Physics Vol 1, 13.7;
// AP Physics 1/2/C CEDs (Fall 2024); Scherr, Shaffer & Vokos 2001 (simultaneity); Ashby via
// Ohio State Astronomy 162 (GPS). Research run 2026-12-08, kids-learning/HANDOFF.md.
var C_SPEED = "c = 3.00 × 10⁸ m/s";
var RUNGS = [
{
  id: "frames", title: "Frames of reference",
  idea: "Every speed is measured FROM somewhere. That point of view is a frame of reference. A frame that isn't speeding up, slowing down or turning is an inertial frame. Galileo noticed that the laws of motion work the same in every inertial frame. On a smooth train you can't feel that you're moving.",
  eq: ["Everyday speeds add:  v(ground) = v(object on train) + v(train)"],
  taps: [
    { q: "You're on a smooth train moving at a steady 30 m/s. You toss a ball straight up. Where does it land?",
      c: ["Back in your hand", "Behind you", "In front of you"], a: 0,
      f: ["Right. The ball already moves at 30 m/s with you and the train. Nothing pushes it backward, so it comes straight back down to you.",
          "This is the old idea that the train 'moves out from under' the ball. The ball keeps the train's 30 m/s the whole time, so it stays with you.",
          "Nothing pushes the ball forward faster than the train. It shares the train's motion, so it lands in your hand."] },
    { q: "You're in a windowless train car moving at a perfectly steady speed. Is there any experiment inside the car that proves you're moving?",
      c: ["Yes, drop a ball and watch it drift", "Yes, swing a pendulum", "No. Physics works the same in every inertial frame"], a: 2,
      f: ["A dropped ball falls straight down in a steadily moving car, exactly like it does on the platform.",
          "A pendulum swings the same way at rest or at a steady speed. Only speeding up, slowing down or turning would show.",
          "Right. This is Galileo's principle of relativity, and Einstein's first rule keeps it. There's no 'absolute rest' you can detect."] },
    { q: "A passenger throws a ball forward at 10 m/s on a train moving at 30 m/s. How fast is the ball moving for someone standing by the track?",
      c: ["20 m/s", "30 m/s", "40 m/s", "300 m/s"], a: 2,
      f: ["That would be throwing it backward. Forward speeds add.",
          "That's just the train's speed. The throw adds to it.",
          "Right. At everyday speeds, velocities simply add: 30 + 10 = 40 m/s. Hold onto this rule. Light is about to break it.",
          "Speeds add; they don't multiply."] }
  ],
  work: [
    { q: "A plane flies at 250 m/s. A flight attendant walks toward the front at 1.5 m/s. How fast is the attendant moving relative to the ground?",
      unit: "m/s", ans: 251.5, tol: 0.005, hint: "Both motions point the same way, so add them.",
      steps: ["Same direction, so velocities add.", "v = 250 + 1.5 = 251.5 m/s"] },
    { q: "A car moving at 25 m/s turns on its headlights. Under the OLD everyday rule, light would leave the car at c + 25 m/s. By how many m/s would the light beat c, according to the old rule?",
      unit: "m/s", ans: 25, tol: 0.01, hint: "Old rule: v(ground) = v(light from car) + v(car).",
      steps: ["Old rule: v = c + 25 m/s, so it beats c by 25 m/s.",
              "Experiments measure 0. Light from a moving source still travels at exactly c. That's the crack in the everyday rule, and the next rung is about it."] }
  ],
  explain: { p: "In your own words: what is a frame of reference, and why can't you tell whether a smooth train is moving without looking outside?",
    model: "A frame of reference is the point of view you measure positions, times and speeds from, like 'the platform' or 'the train'. If the train moves at a steady speed in a straight line, it's an inertial frame. The laws of motion work exactly the same in every inertial frame, so a dropped ball, a pendulum or a thrown ball behaves the same as it would at rest. No experiment inside can show 'absolute' motion. You can only say you're moving relative to something else.",
    check: ["I said a frame is the point of view you measure from", "I said steady speed in a straight line (no acceleration) = inertial", "I said the laws of physics are the same in every inertial frame", "I said there's no experiment inside that shows absolute motion"] }
},
{
  id: "postulates", title: "Einstein's two rules",
  idea: "In 1887 Michelson and Morley tried to measure Earth moving through the 'ether' that light was supposed to travel in. They found nothing: light had the same speed in every direction. In 1905 Einstein built special relativity on two rules (postulates). (1) The laws of physics are the same in every inertial frame. (2) Light in a vacuum travels at the same speed c for every observer, no matter how fast the source or the observer is moving.",
  eq: [C_SPEED, "speed = distance ÷ time"],
  taps: [
    { q: "A spaceship moving at 0.5c shines a flashlight forward. The crew measures the light at c. What speed does an observer on Earth measure?",
      c: ["1.5c", "c", "0.5c", "It depends on which way Earth is moving"], a: 1,
      f: ["That's the everyday adding rule. It fails for light. This is exactly what Einstein's second rule says.",
          "Right. Everyone measures light at c. Something else has to give, and it turns out to be time and distance.",
          "Light doesn't slow down for anyone. Every observer measures c.",
          "No. Light's speed doesn't depend on how the source or the observer moves."] },
    { q: "What did the Michelson–Morley experiment find?",
      c: ["Light is faster in the direction Earth moves", "No difference in light's speed in any direction", "Proof that the ether exists", "Light slows down in a vacuum"], a: 1,
      f: ["That's what they EXPECTED. They measured no difference.", "Right. A 'failed' experiment that changed physics: no ether wind, same speed of light every way.", "The opposite. The result was evidence against the ether.", "Light travels at c in a vacuum. It's slower in glass or water, not in empty space."] },
    { q: "Which of these is NOT one of Einstein's two postulates?",
      c: ["The laws of physics are the same in every inertial frame", "The speed of light is the same for every observer", "Time passes at the same rate for everyone"], a: 2,
      f: ["That's postulate 1.", "That's postulate 2.", "Right. Einstein threw this one OUT. Keeping both postulates forces time to run differently for different observers."] }
  ],
  work: [
    { q: "The Sun is 1.50 × 10¹¹ m from Earth. How many seconds does its light take to reach us?",
      unit: "s", ans: 500, tol: 0.01, hint: "time = distance ÷ speed, with c = 3.00 × 10⁸ m/s.",
      steps: ["t = d ÷ c", "t = (1.50 × 10¹¹) ÷ (3.00 × 10⁸)", "t = 500 s, about 8.3 minutes. You always see the Sun as it was 8 minutes ago."] },
    { q: "A light-year is how far light goes in one year (3.16 × 10⁷ s). How many meters is that? (Type it like 9.5e15 or 9.5x10^15.)",
      unit: "m", ans: 9.48e15, tol: 0.01, hint: "distance = speed × time.",
      steps: ["d = c × t", "d = (3.00 × 10⁸) × (3.16 × 10⁷)", "d ≈ 9.48 × 10¹⁵ m. A light-year is a DISTANCE, not a time."] }
  ],
  explain: { p: "Speed = distance ÷ time. If two observers measure the SAME speed for one light pulse but disagree about how far it went, what else must they disagree about? Explain why Einstein's second rule forces this.",
    model: "If both observers measure the light at c, but one of them sees it travel a longer path (because, to them, the source was moving), then the only way to get the same speed is for that observer to also measure a longer time. Speed = distance ÷ time, and the speed is fixed at c for everyone. So distance and time can't be the same for everyone. They depend on your frame. That's where time dilation and length contraction come from.",
    check: ["I used speed = distance ÷ time", "I said c is fixed for everyone", "I said different distances force different times", "I said time and distance depend on the frame"] }
},
{
  id: "simul", title: "Same time? Depends who's asking",
  idea: "Two events that happen at the same time in one frame can happen at different times in another frame moving past it. This is the relativity of simultaneity. Careful: it is NOT about light taking time to reach you. Each observer has already corrected for that, and they still disagree. Neither one is wrong.",
  eq: ["Events at the same place and the same time are simultaneous for everyone.", "Events far apart along the line of motion can be simultaneous in one frame and not another."],
  taps: [
    { q: "Lightning strikes both ends of a moving train. Ana stands on the platform, exactly halfway between the strikes, and both flashes reach her at the same moment. Ben sits at the middle of the train, moving toward the front strike. Which flash reaches Ben first?",
      c: ["The front flash", "The back flash", "Both at once"], a: 0,
      f: ["Right. Ben is moving toward the front flash and away from the back one, so the front light reaches him first. Even Ana agrees with that.",
          "Ben moves away from the back flash, so that light has farther to catch up.",
          "Both arrive together for Ana, who stands still at the midpoint. Ben is moving toward the front strike."] },
    { q: "In Ben's own frame he is at rest at the middle of the train. Both flashes traveled equal distances at speed c. The front flash arrived first. What must Ben conclude?",
      c: ["The strikes happened at the same time", "The front strike happened first", "The back strike happened first"], a: 1,
      f: ["Equal distances, same speed c, but different arrival times. They can't have started together in his frame.",
          "Right. Equal distances at the same speed, and the front arrived first, so the front strike really happened first in Ben's frame. This is after he corrects for travel time.",
          "Then the back flash would have arrived first. It didn't."] },
    { q: "Ana says the strikes were simultaneous. Ben says the front came first. Who's right?",
      c: ["Ana, because she's standing still", "Ben, because he's on the train", "Both. Simultaneity depends on the frame", "Neither"], a: 2,
      f: ["There's no 'really standing still'. That was rung 1. The platform is just another frame.",
          "Ben's frame isn't special either.",
          "Right. 'At the same time' is not absolute. Each frame has its own, equally valid answer.",
          "Both measured correctly in their own frames."] },
    { q: "A student says: 'Ben only THINKS the front strike came first because its light got to him sooner.' Is that the right explanation?",
      c: ["Yes, it's just light delay", "No. Even after correcting for light travel time, Ben's frame has the front strike first"], a: 1,
      f: ["This is the most common mistake, even among college students (Scherr et al., 2001). The disagreement is about WHEN the events happened, after the delay is subtracted out.",
          "Right. It's not an optical illusion or a delay effect. The events have different times in his frame."] },
    { q: "Two firecrackers go off at the same place and the same instant in one frame. Could a moving observer see them go off at different times?",
      c: ["Yes", "No"], a: 1,
      f: ["Events at the SAME place and time stay simultaneous for everyone. The disagreement only happens for events far apart along the direction of motion.",
          "Right. Same place, same time = same for everyone. The disagreement needs distance between the events."] }
  ],
  work: [
    { q: "In Ben's frame the train is 300 m long and he sits in the middle. How many microseconds (µs) does a flash from one end take to reach him? (1 µs = 10⁻⁶ s)",
      unit: "µs", ans: 0.5, tol: 0.01, hint: "He's 150 m from each end. t = d ÷ c, then turn seconds into µs.",
      steps: ["d = 150 m", "t = 150 ÷ (3.00 × 10⁸) = 5.0 × 10⁻⁷ s", "5.0 × 10⁻⁷ s = 0.5 µs. Ben subtracts 0.5 µs from BOTH arrival times. The front still comes first, so in his frame the front strike was first."] }
  ],
  explain: { p: "Explain the train-and-lightning puzzle to a friend. Why do Ana and Ben disagree about whether the strikes were simultaneous, and why isn't either one wrong?",
    model: "Ana stands halfway between the strikes and both flashes reach her together, so in her frame they were simultaneous. Ben is on the train, moving toward the front strike, so the front flash reaches him first. In his own frame he's at rest in the middle, both flashes traveled the same distance at the same speed c, and he corrects for travel time, so he concludes the front strike really happened first. Light has the same speed in both frames, so they can't both say 'same time'. Simultaneity depends on the frame. Neither frame is the 'real' one, so both are right.",
    check: ["I explained why the front flash reaches Ben first", "I said light travels at c for both of them", "I said it's NOT just light delay. He corrects for that", "I said simultaneity depends on the frame and both are right"] }
},
{
  id: "time", title: "Moving clocks run slow",
  idea: "Picture a light clock: a pulse bouncing between two mirrors. Each bounce is one tick. On a moving ship, an Earth observer sees the pulse travel a longer, slanted path. Light can't go faster, so each tick takes longer. Moving clocks run slow. Proper time (Δt₀) is the time on a clock that's at rest with the events, which is the shortest time anyone measures. It applies to ALL clocks: watches, heartbeats and aging.",
  eq: ["γ = 1 / √(1 − v²/c²)   (γ is never less than 1)", "Δt = γ Δt₀   (Δt₀ = proper time)", "Nice numbers: 0.6c → γ = 1.25 · 0.8c → γ = 5/3 ≈ 1.67"],
  taps: [
    { q: "A light clock rides on a fast spaceship. Seen from Earth, what is the light pulse's path like?",
      c: ["Shorter, so the clock runs fast", "Longer and slanted, so each tick takes longer", "Exactly the same as on the ship"], a: 1,
      f: ["From Earth the mirrors move sideways while the light bounces, so the path is longer, not shorter.",
          "Right. Longer path at the same speed c means a longer time per tick. That's time dilation.",
          "The crew sees a straight up-and-down path. Earth sees a zig-zag, which is longer."] },
    { q: "A spaceship flies past Earth at 0.8c. Whose clock runs slow?",
      c: ["The ship's, and Earth agrees", "Earth's, and the ship agrees", "Each one measures the OTHER's clock as slow", "Neither"], a: 2,
      f: ["Earth does measure the ship's clock as slow. But the crew is in an equally good frame.",
          "The crew measures Earth's clock as slow. But Earth measures theirs as slow too.",
          "Right. It's symmetric, and that's the whole meaning of 'relative'. There's no contradiction because they can't compare clocks side by side without one of them turning around (that's the twin rung).",
          "Both effects are real and measured."] },
    { q: "Does an astronaut's wristwatch slow down too, or only the light clock?",
      c: ["Only light clocks", "Every clock: watches, heartbeats, aging. Time itself runs slow", "The watch speeds up to make up for it"], a: 1,
      f: ["If the watch didn't slow, the crew could compare it with the light clock and detect their motion. That breaks postulate 1.",
          "Right. The light clock just makes it easy to see. All processes slow down by the same γ.",
          "No. All clocks agree with each other on the ship."] },
    { q: "What is γ at v = 0.6c?",
      c: ["0.8", "1.25", "1.67", "0.6"], a: 1,
      f: ["0.8 is √(1 − 0.36). You still need to flip it: 1 ÷ 0.8.",
          "Right. 1 − 0.6² = 0.64, √0.64 = 0.8, 1 ÷ 0.8 = 1.25.",
          "That's γ at 0.8c.",
          "γ is never less than 1."] },
    { q: "Who measures the PROPER time between two ticks of the astronaut's watch?",
      c: ["The astronaut, at rest with the watch", "Earth", "Whoever is moving faster"], a: 0,
      f: ["Right. Proper time is measured by the clock that's present at both events, at rest with them. It's the shortest time anyone measures.",
          "To Earth the watch is moving, so Earth measures the stretched (dilated) time Δt.",
          "There's no absolute 'faster'. Ask who is at rest with the clock."] }
  ],
  work: [
    { q: "Find γ for v = 0.80c.",
      unit: "", ans: 1.667, tol: 0.01, hint: "v/c = 0.8. Square it, subtract from 1, take the square root, then flip.",
      steps: ["v²/c² = 0.8² = 0.64", "1 − 0.64 = 0.36", "√0.36 = 0.6", "γ = 1 ÷ 0.6 ≈ 1.67 (exactly 5/3)"] },
    { q: "A ship moves at 0.60c. The astronaut's watch measures 10.0 s for a task on board (proper time). How long does Earth measure?",
      unit: "s", ans: 12.5, tol: 0.01, hint: "γ at 0.6c is 1.25. Δt = γ Δt₀.",
      steps: ["γ = 1.25", "Δt = γ Δt₀ = 1.25 × 10.0 s", "Δt = 12.5 s. Earth's time is longer: the moving clock runs slow."] },
    { q: "A muon lives 2.2 µs in its own frame. It moves at 0.995c, where γ = 10.0. How long does it live as measured from Earth?",
      unit: "µs", ans: 22, tol: 0.02, hint: "The muon's own lifetime is the proper time.",
      steps: ["Δt₀ = 2.2 µs (proper time, the muon's own clock)", "Δt = γ Δt₀ = 10.0 × 2.2 µs", "Δt = 22 µs. Ten times longer, which is why muons made high in the air reach the ground."] }
  ],
  explain: { p: "Using the light clock, explain why a moving clock ticks slow. Then explain how the astronaut and the Earth observer can EACH say the other's clock is slow.",
    model: "In a light clock a pulse bounces between two mirrors. On the ship the crew sees it go straight up and down. From Earth, the mirrors move sideways while the pulse travels, so it follows a longer slanted path. Light has the same speed c for both, so a longer path means each tick takes longer in Earth's frame: the moving clock runs slow, by the factor γ. It's symmetric. From the ship, Earth is the one moving, so the crew measures Earth's clocks as slow. Both are right because neither frame is special, and they can't compare clocks side by side unless one of them turns around.",
    check: ["I described the longer slanted path seen from Earth", "I said c is the same, so a longer path = a longer tick", "I named γ or the equation Δt = γΔt₀", "I explained it's symmetric because neither frame is special"] }
},
{
  id: "length", title: "Moving rulers shrink",
  idea: "An object moving past you is measured shorter along its direction of motion: length contraction. Proper length (L₀) is measured by someone at rest with the object, and it's the longest length anyone measures. Only the length along the motion shrinks; height and width stay the same. It's a real measured result, not an optical illusion.",
  eq: ["L = L₀ / γ   (L₀ = proper length)", "Memory line: moving clocks run slow, moving rulers shrink."],
  taps: [
    { q: "A ship that's 100 m long at rest flies past Earth at 0.6c (γ = 1.25). What length does Earth measure?",
      c: ["100 m", "80 m", "125 m", "60 m"], a: 1,
      f: ["That's the proper length, which only the crew measures.", "Right. L = 100 ÷ 1.25 = 80 m.", "Moving lengths get shorter, not longer. Divide by γ.", "Divide by γ (1.25), not multiply by v/c."] },
    { q: "Which dimension of the moving ship is contracted?",
      c: ["All three", "Only the length along its motion", "Only its height"], a: 1,
      f: ["Height and width are across the motion, so they stay the same.", "Right. Contraction happens only along the direction of motion.", "Height is across the motion. It doesn't change."] },
    { q: "Who measures the proper length of the ship?",
      c: ["The crew, at rest with it", "Earth", "Both"], a: 0,
      f: ["Right. Proper length is measured at rest with the object.", "To Earth the ship is moving, so Earth measures it contracted.", "Only the crew is at rest with the ship."] },
    { q: "Muons made about 10 km up reach the ground even though they 'should' decay first. In the MUON's own frame, why do they make it?",
      c: ["Its own clock runs slow", "The atmosphere rushing past is contracted, so there's less distance to cover", "It goes faster than light"], a: 1,
      f: ["In its own frame the muon is at rest, so its own clock runs normally. Slow clocks are EARTH's explanation.",
          "Right. Earth's explanation is time dilation; the muon's explanation is length contraction. Same answer, either frame.",
          "Nothing with mass reaches c."] }
  ],
  work: [
    { q: "A spaceship is 50.0 m long at rest. It moves past Earth at 0.80c. What length does Earth measure?",
      unit: "m", ans: 30, tol: 0.01, hint: "γ at 0.8c is 5/3. L = L₀ ÷ γ.",
      steps: ["γ = 5/3 ≈ 1.667", "L = 50.0 ÷ 1.667", "L = 30.0 m"] },
    { q: "A muon moves at 0.995c (γ = 10.0). In Earth's frame it crosses 4,600 m of atmosphere. How thick is that atmosphere in the muon's frame?",
      unit: "m", ans: 460, tol: 0.02, hint: "Earth's 4,600 m is the proper length of the atmosphere.",
      steps: ["L₀ = 4,600 m (at rest with Earth)", "L = L₀ ÷ γ = 4,600 ÷ 10.0", "L = 460 m. That's an easy trip in the muon's 2.2 µs."] },
    { q: "In Earth's frame, how far does a muon at 0.995c travel in its dilated lifetime of 22 µs? Answer in km.",
      unit: "km", ans: 6.57, tol: 0.02, hint: "d = v × t. v = 0.995 × 3.00 × 10⁸ m/s, t = 22 × 10⁻⁶ s.",
      steps: ["v = 0.995 × 3.00 × 10⁸ = 2.985 × 10⁸ m/s", "d = 2.985 × 10⁸ × 22 × 10⁻⁶ = 6,567 m", "d ≈ 6.57 km. Without relativity (2.2 µs) it would only go about 0.66 km."] }
  ],
  explain: { p: "Explain the muon puzzle twice: once from Earth's point of view and once from the muon's. Why do both give the same answer?",
    model: "Muons live about 2.2 µs at rest. That's only enough time to go about 660 m, yet they reach the ground from about 10 km up. From Earth's frame, the muon is moving at 0.995c, so its clock runs slow by γ ≈ 10 and it lives about 22 µs, long enough to travel several kilometers. From the muon's frame, it's at rest and lives its normal 2.2 µs, but the atmosphere is rushing past it, so the atmosphere is contracted by γ to a fraction of its thickness, short enough to cross. Both frames predict the same thing, the muon reaching the ground. They just explain it with different effects: time dilation for Earth, length contraction for the muon.",
    check: ["Earth's view: the muon's clock runs slow (time dilation)", "Muon's view: the atmosphere is contracted (length contraction)", "I said both predict the muon reaches the ground", "I said it's a real measured result, not an illusion"] }
},
{
  id: "addv", title: "Adding speeds near light",
  idea: "The everyday rule (just add speeds) is only an approximation. Near light speed you have to use the relativistic velocity addition formula. It always gives an answer below c for anything with mass, and exactly c for light.",
  eq: ["u = (v + u′) / (1 + v·u′/c²)", "v = ship's speed, u′ = speed relative to the ship, u = speed measured from Earth"],
  taps: [
    { q: "A ship moving at 0.8c fires a probe forward at 0.8c relative to the ship. What does Earth measure?",
      c: ["1.6c", "Exactly c", "Less than c, about 0.98c", "0.8c"], a: 2,
      f: ["That's the everyday rule, which breaks down near c.", "Only light travels at exactly c.", "Right. (0.8 + 0.8) ÷ (1 + 0.64) ≈ 0.976c.", "The probe is going forward relative to the ship, so it's faster than the ship."] },
    { q: "At everyday speeds (cars, planes), why does the simple adding rule work so well?",
      c: ["v·u′/c² is tiny, so the bottom of the formula is almost exactly 1", "Relativity only applies in space", "It doesn't work at all"], a: 0,
      f: ["Right. c² is huge, so for slow speeds the correction is too small to notice.", "Relativity applies everywhere. The effects are just tiny at low speed.", "It works to many decimal places at everyday speeds."] }
  ],
  work: [
    { q: "A ship moves at 0.80c and fires a probe forward at 0.80c relative to the ship. Find the probe's speed relative to Earth, as a fraction of c (e.g. 0.95).",
      unit: "c", ans: 0.976, tol: 0.005, hint: "Use the speeds in units of c: u = (0.8 + 0.8) ÷ (1 + 0.8 × 0.8).",
      steps: ["Top: 0.8 + 0.8 = 1.6", "Bottom: 1 + 0.8 × 0.8 = 1.64", "u = 1.6 ÷ 1.64 ≈ 0.976c, still under c"] },
    { q: "A ship moving at 0.50c shines a light forward (u′ = 1c). Use the formula. What speed does Earth measure, as a fraction of c?",
      unit: "c", ans: 1, tol: 0.005, hint: "Put u′ = 1 into the formula.",
      steps: ["Top: 0.5 + 1 = 1.5", "Bottom: 1 + 0.5 × 1 = 1.5", "u = 1.5 ÷ 1.5 = 1c. The formula has postulate 2 built in."] }
  ],
  explain: { p: "Why can't you get past light speed by stacking speeds, like a probe fired from a fast ship?",
    model: "Near light speed, speeds don't simply add. The relativistic formula divides by (1 + v·u′/c²), which grows as the speeds grow, so the result always stays below c for anything with mass. A probe fired at 0.8c from a ship going 0.8c only reaches about 0.976c from Earth's view. And if you plug in light, you get exactly c, which matches Einstein's second rule. At everyday speeds the correction is tiny, which is why the simple adding rule seemed right for centuries.",
    check: ["I said speeds don't simply add near c", "I mentioned the formula or the dividing term", "I gave an example that stays under c", "I said the old rule works at everyday speeds"] }
},
{
  id: "twins", title: "The twin paradox",
  idea: "One twin stays on Earth. The other flies to a star and back near light speed. When they meet, the traveler is younger. It's not symmetric: the traveler turns around and switches from an outbound frame to an inbound frame, so her path through spacetime is different from Earth's. The two twins take different paths between the same two events (leaving and meeting again), and different paths have different amounts of proper time.",
  eq: ["Earth time = total distance ÷ speed", "Traveler's time = Earth time ÷ γ"],
  taps: [
    { q: "When the twins meet again, who is younger?",
      c: ["The Earth twin", "The traveling twin", "They're the same age"], a: 1,
      f: ["The Earth twin stays in one inertial frame the whole time and ages the most.", "Right. The traveler's path through spacetime has less proper time.", "They really are different ages. Muons and atomic clocks flown on planes confirm the effect."] },
    { q: "Each twin sees the other's clock run slow during the trip. So why isn't the result symmetric?",
      c: ["The traveler switches frames at the turnaround, so her path is different", "Earth is heavier", "It IS symmetric. They end up the same age"], a: 0,
      f: ["Right. Earth stays in one inertial frame; the traveler uses two. Their paths between the same two events differ, so their elapsed times differ.", "Mass has nothing to do with it in special relativity.", "They don't. Only one twin changed frames."] },
    { q: "Could the traveling twin use this to 'jump' into Earth's future?",
      c: ["Yes. She comes back to a future Earth", "No, it's only a math trick"], a: 0,
      f: ["Right. Moving fast is a one-way ticket forward in time. There's no going back.", "It's real. Atomic clocks flown around the world on airliners came back measurably behind the ones on the ground (Hafele–Keating, 1971)."] }
  ],
  work: [
    { q: "A star is 8.0 light-years away. The traveler goes there and back at 0.80c. How many years pass on Earth?",
      unit: "years", ans: 20, tol: 0.01, hint: "Round trip = 16 light-years. At 0.8c, time = distance ÷ speed.",
      steps: ["Total distance = 2 × 8.0 = 16 light-years", "t = 16 ÷ 0.80 = 20 years"] },
    { q: "Same trip (0.80c, γ = 5/3). How many years pass for the traveler?",
      unit: "years", ans: 12, tol: 0.01, hint: "Traveler's time = Earth time ÷ γ.",
      steps: ["Traveler's time = 20 ÷ (5/3)", "= 20 × 3/5 = 12 years"] },
    { q: "How many years younger is the traveler when they meet?",
      unit: "years", ans: 8, tol: 0.01, hint: "Subtract.",
      steps: ["20 − 12 = 8 years younger"] }
  ],
  explain: { p: "Why is the twin paradox not really a paradox?",
    model: "It looks like a paradox because each twin sees the other's clock run slow, so each should think the other is younger. But the situation isn't symmetric. The Earth twin stays in one inertial frame the whole time. The traveler goes out in one frame, turns around and comes back in a different frame. Because they take different paths through spacetime between leaving and meeting, they measure different amounts of time, and the traveler's path has less. So everyone agrees, in the end, that the traveler is younger.",
    check: ["I said why it LOOKS like a paradox (each sees the other slow)", "I said the Earth twin stays in one frame", "I said the traveler switches frames at the turnaround", "I said everyone agrees the traveler is younger"] }
},
{
  id: "emc2", title: "E = mc² and the speed limit",
  idea: "Mass is a form of energy. An object at rest has rest energy E₀ = mc². Because c² is enormous, a tiny mass is a huge amount of energy. In nuclear reactions (fission, fusion, decay), the products have slightly less mass than what you started with. That mass difference (the mass defect) comes out as energy. This is the one relativity equation on the AP Physics 2 exam. As something speeds up, its kinetic energy grows without limit as v approaches c, so nothing with mass can reach c.",
  eq: ["E₀ = mc²   (rest energy)", "Energy released = Δm · c²   (mass defect)", "KE = (γ − 1) mc²"],
  taps: [
    { q: "Why can't a spaceship ever reach the speed of light?",
      c: ["The energy needed grows without limit as v gets close to c", "Light pushes back on it", "Space has friction"], a: 0,
      f: ["Right. KE = (γ − 1)mc², and γ shoots up toward infinity as v nears c. Note: older books say 'its mass becomes infinite'. Today physicists say mass stays the same and the ENERGY grows without limit.", "Light doesn't push back.", "Empty space has no friction."] },
    { q: "In the Sun, four hydrogen nuclei fuse into one helium nucleus. Compared with the four hydrogens, the helium's mass is:",
      c: ["More", "Less. The missing mass became energy", "Exactly the same"], a: 1,
      f: ["Energy comes OUT of the Sun, so mass has to go down.", "Right. About 0.7% of the mass turns into energy. That's sunlight.", "If nothing changed, no energy would be released."] },
    { q: "What does E = mc² really say?",
      c: ["Only things moving at c have energy", "Mass and energy are two forms of the same thing. A tiny mass is a huge energy", "It only applies to light"], a: 1,
      f: ["The m is the mass at REST. It applies to a rock sitting still.", "Right. c² = 9 × 10¹⁶, so 1 kg is 9 × 10¹⁶ J.", "Light has no rest mass. E = mc² is about objects with mass."] }
  ],
  work: [
    { q: "What is the rest energy of 1.0 g (0.0010 kg) of matter? (Type it like 9e13.)",
      unit: "J", ans: 9e13, tol: 0.01, hint: "E = mc², c² = 9.0 × 10¹⁶ m²/s².",
      steps: ["E = m c²", "E = 0.0010 × (3.00 × 10⁸)²", "E = 0.0010 × 9.0 × 10¹⁶ = 9.0 × 10¹³ J, about what a big power plant makes in a day"] },
    { q: "A nuclear reaction loses 3.0 × 10⁻²⁹ kg of mass. How much energy is released?",
      unit: "J", ans: 2.7e-12, tol: 0.01, hint: "Energy = Δm c².",
      steps: ["E = Δm c²", "E = 3.0 × 10⁻²⁹ × 9.0 × 10¹⁶", "E = 2.7 × 10⁻¹² J for one reaction. Multiply by trillions of trillions of reactions and you get a star."] },
    { q: "Challenge: what is the kinetic energy of a 1.0 kg object moving at 0.60c? (γ = 1.25)",
      unit: "J", ans: 2.25e16, tol: 0.01, hint: "KE = (γ − 1)mc².",
      steps: ["γ − 1 = 0.25", "mc² = 1.0 × 9.0 × 10¹⁶ = 9.0 × 10¹⁶ J", "KE = 0.25 × 9.0 × 10¹⁶ = 2.25 × 10¹⁶ J. ½mv² would give 1.62 × 10¹⁶ J, too low at this speed."] }
  ],
  explain: { p: "Explain what E = mc² means, using the Sun as your example. Then say why no spaceship can reach light speed.",
    model: "E = mc² says mass and energy are two forms of the same thing, and because c² is huge, a small amount of mass equals an enormous amount of energy. In the Sun, hydrogen nuclei fuse into helium. The helium has slightly less mass than the hydrogen that made it. That missing mass, the mass defect, is released as energy, which reaches us as sunlight. As for the speed limit: kinetic energy equals (γ − 1)mc², and γ grows without limit as speed approaches c, so reaching c would take infinite energy. The mass itself doesn't change; the energy needed does.",
    check: ["I said mass and energy are forms of the same thing", "I explained the mass defect in fusion", "I said the energy needed grows without limit near c", "I avoided saying 'mass increases with speed'"] }
},
{
  id: "equiv", title: "Gravity or acceleration? (into general relativity)",
  idea: "General relativity starts with what Einstein called his happiest thought. Inside a closed box, you can't tell whether you're feeling gravity or being accelerated. Floating in deep space feels exactly like falling freely. This is the equivalence principle, and it's on the AP Physics 1 exam (Topic 2.6). It also tells you inertial mass and gravitational mass are the same thing.",
  eq: ["Apparent weight in a box accelerating up at a: W = m(g + a)", "Gravity weakens with distance: g ∝ 1/r²"],
  taps: [
    { q: "You wake up in a windowless room. A dropped ball falls to the floor at 9.8 m/s². Where could you be?",
      c: ["Only on Earth", "On Earth, OR in a rocket accelerating at 9.8 m/s² in deep space", "Only in a rocket"], a: 1,
      f: ["A rocket accelerating at 9.8 m/s² gives the exact same result.", "Right. No experiment inside the room can tell them apart. That's the equivalence principle.", "Earth's gravity gives the exact same result."] },
    { q: "Why do astronauts on the space station float?",
      c: ["There's no gravity up there", "They're in free fall around Earth, which feels the same as no gravity", "Magnets in the station"], a: 1,
      f: ["Gravity at the station is still about 89% of surface gravity. Something else is going on.", "Right. The station and everyone in it fall together around Earth. Falling freely feels exactly like weightlessness.", "No magnets. Free fall."] },
    { q: "A light beam crosses a rocket that is accelerating upward. To someone inside, the beam's path:",
      c: ["Is perfectly straight", "Curves down toward the floor", "Curves up toward the ceiling"], a: 1,
      f: ["The floor accelerates up while the light crosses, so the beam hits lower on the far wall.", "Right. And by the equivalence principle gravity must do the same thing, so gravity bends light. That was confirmed in 1919.", "The floor is moving up toward the beam, so the beam ends up lower, not higher."] }
  ],
  work: [
    { q: "The space station orbits 400 km up. Earth's radius is 6,370 km. What percent of surface gravity is there at the station?",
      unit: "%", ans: 88.5, tol: 0.015, hint: "g ∝ 1/r². Compare (6,370 ÷ 6,770)².",
      steps: ["r at the station = 6,370 + 400 = 6,770 km", "(6,370 ÷ 6,770)² = (0.941)² ≈ 0.885", "About 88.5% of surface gravity. The astronauts float because they're falling, not because gravity is gone."] },
    { q: "You stand on a scale in an elevator accelerating UP at 2.0 m/s². Your mass is 60 kg. What does the scale read, in newtons? (g = 9.8 m/s²)",
      unit: "N", ans: 708, tol: 0.01, hint: "Apparent weight W = m(g + a).",
      steps: ["W = m(g + a)", "W = 60 × (9.8 + 2.0) = 60 × 11.8", "W = 708 N. You can't tell this from standing on a planet with g = 11.8 m/s²."] }
  ],
  explain: { p: "Explain the equivalence principle using an elevator or rocket. Then explain why it means gravity should bend light.",
    model: "The equivalence principle says that inside a closed box you can't tell gravity from acceleration. A ball dropped in a rocket accelerating at 9.8 m/s² in deep space falls exactly like one dropped on Earth, and a freely falling elevator feels weightless, just like floating in space. Now shine a light across an accelerating rocket: while the light crosses, the floor moves up, so the beam hits lower on the far wall and looks curved to people inside. Since acceleration and gravity are indistinguishable, gravity must bend light too. That was measured during the 1919 solar eclipse.",
    check: ["I said you can't tell gravity from acceleration in a closed box", "I gave the elevator or rocket example", "I explained the light beam curving in the accelerating rocket", "I connected it to gravity bending light"] }
},
{
  id: "gps", title: "Gravity slows time (and your phone's GPS knows it)",
  idea: "General relativity says clocks deeper in gravity run slower than clocks higher up. In 2010, NIST measured two atomic clocks differing in height by about a foot run at different rates. GPS satellites orbit about 12,550 miles up. Weaker gravity up there makes their clocks run FAST by about 45 µs per day. Their orbital speed (special relativity) makes them run SLOW by about 7 µs per day. Net result: about 38 µs per day fast. The clocks are set to tick slightly slow before launch to cancel it.",
  eq: ["Net GPS drift ≈ +45 − 7 = +38 µs per day", "Distance light travels = c × time"],
  taps: [
    { q: "One clock sits in a basement, another on the roof. Which runs slower?",
      c: ["The basement clock", "The roof clock", "Neither. Clocks don't care about height"], a: 0,
      f: ["Right. The basement is deeper in Earth's gravity, so time runs a tiny bit slower there.", "The roof is higher, in slightly weaker gravity, so its clock runs a bit faster.", "Atomic clocks can measure the difference across about a foot of height."] },
    { q: "GPS satellite clocks, counting ONLY the gravity effect:",
      c: ["Run fast compared to the ground", "Run slow compared to the ground"], a: 0,
      f: ["Right. Up there gravity is weaker, so time runs faster: about +45 µs per day.", "That's the speed effect. Gravity alone makes higher clocks run faster."] },
    { q: "GPS satellite clocks, counting ONLY their speed (special relativity):",
      c: ["Run fast", "Run slow"], a: 1,
      f: ["Moving clocks run slow, which is rung 4.", "Right. About −7 µs per day. Moving clocks run slow."] },
    { q: "Put both effects together. Without correction, a GPS clock would:",
      c: ["Run fast by about 38 µs per day", "Run slow by about 38 µs per day", "Be exactly right; the effects cancel"], a: 0,
      f: ["Right. Gravity (+45) beats speed (−7). Engineers set the clocks to run slow before launch.", "Gravity's +45 is bigger than speed's −7.", "They don't cancel. 45 is not 7."] }
  ],
  work: [
    { q: "If nobody corrected it, a GPS clock gains about 38 µs per day. How many µs would it gain in one week?",
      unit: "µs", ans: 266, tol: 0.01, hint: "38 × 7.",
      steps: ["38 µs/day × 7 days = 266 µs"] },
    { q: "GPS finds your position by timing radio signals that travel at c. How far does light travel in 38 µs? Answer in km.",
      unit: "km", ans: 11.4, tol: 0.01, hint: "d = c × t, with t = 38 × 10⁻⁶ s.",
      steps: ["d = 3.00 × 10⁸ × 38 × 10⁻⁶", "d = 11,400 m = 11.4 km", "That's why GPS clocks have to agree to billionths of a second. A small timing error is a huge distance error."] },
    { q: "Challenge: a GPS satellite moves at 3,870 m/s. At low speeds a moving clock falls behind by a fraction of about v²/(2c²). How many µs does it fall behind in one day (86,400 s)?",
      unit: "µs", ans: 7.2, tol: 0.03, hint: "Fraction = 3,870² ÷ (2 × 9.0 × 10¹⁶). Multiply by 86,400 s, then by 10⁶ for µs.",
      steps: ["v² = 3,870² ≈ 1.50 × 10⁷", "Fraction = 1.50 × 10⁷ ÷ 1.80 × 10¹⁷ ≈ 8.3 × 10⁻¹¹", "8.3 × 10⁻¹¹ × 86,400 s ≈ 7.2 × 10⁻⁶ s = 7.2 µs. That's the '−7 µs per day'."] }
  ],
  explain: { p: "Explain why GPS satellite clocks would drift without relativity. Name both effects, which direction each one pushes, and which one wins.",
    model: "Two effects act on a GPS clock. First, general relativity: the satellite is far from Earth, where gravity is weaker, and clocks higher up in gravity run faster, by about 45 µs a day. Second, special relativity: the satellite moves fast in orbit, and moving clocks run slow, by about 7 µs a day. Gravity wins, so the clock runs about 38 µs a day fast. GPS works by timing signals that travel at the speed of light, so even microseconds matter. The clocks are set to tick slightly slow before launch to cancel the drift.",
    check: ["Gravity effect: higher clocks run fast (about +45 µs/day)", "Speed effect: moving clocks run slow (about −7 µs/day)", "Net: about +38 µs/day fast; gravity wins", "I said GPS timing is corrected for it"] }
},
{
  id: "curved", title: "Gravity is curved spacetime",
  idea: "Einstein's big idea: mass and energy curve spacetime, and objects in free fall follow the straightest possible paths through that curved spacetime. No force pulls the apple down; it's moving along a straight line in curved spacetime. Physicist John Wheeler put it this way: 'Spacetime tells matter how to move; matter tells spacetime how to curve.' The evidence: starlight bending near the Sun (1919), Mercury's orbit, gravitational lensing, black holes, and gravitational waves (LIGO, 2015).",
  eq: ["Schwarzschild radius (black hole size):  R = 2GM / c²", "G = 6.67 × 10⁻¹¹ N·m²/kg²"],
  taps: [
    { q: "In general relativity, why does a dropped apple fall?",
      c: ["A gravity force pulls it down", "It follows the straightest path through spacetime that Earth has curved", "Air pressure pushes it"], a: 1,
      f: ["That's Newton's picture, and it works great for everyday problems. Einstein replaced the force with curved spacetime.", "Right. Free fall IS straight-line motion, through curved spacetime.", "An apple falls in a vacuum too."] },
    { q: "The 'bowling ball on a trampoline' demo is popular. What's its main weakness?",
      c: ["It uses gravity to explain gravity, and it leaves out time", "It's too accurate", "Nothing. It's exactly right"], a: 0,
      f: ["Right. The marble rolls in because Earth's gravity pulls it down the sheet. And most of the effect for falling apples is the curving of TIME, which a sheet can't show. Use it as a first picture only.", "It's a rough picture, not an accurate one.", "It's a helpful starting picture, but it's not how GR works."] },
    { q: "What did the 1919 solar eclipse show?",
      c: ["The Sun is hollow", "Starlight bent near the Sun by the amount general relativity predicted", "Light slows down near the Sun"], a: 1,
      f: ["Nothing like that.", "Right. Stars near the eclipsed Sun appeared shifted, by about twice what Newton's ideas predicted. It made Einstein famous overnight.", "It was the PATH of the light that changed."] },
    { q: "Gravitational waves are:",
      c: ["Sound waves in space", "Ripples in spacetime itself, moving at c, first detected in 2015", "A kind of light"], a: 1,
      f: ["Sound can't travel through empty space.", "Right. LIGO caught waves from two black holes merging about 1.3 billion light-years away.", "They're not electromagnetic. They're stretches and squeezes of space itself."] },
    { q: "A black hole's event horizon is:",
      c: ["Its solid surface", "The boundary past which nothing, not even light, can escape", "Where it stops pulling"], a: 1,
      f: ["A black hole has no solid surface at the horizon.", "Right. Its size is the Schwarzschild radius, R = 2GM/c².", "Gravity doesn't switch off anywhere."] }
  ],
  work: [
    { q: "How small would the Sun (M = 1.99 × 10³⁰ kg) have to be squeezed to become a black hole? Find its Schwarzschild radius in km.",
      unit: "km", ans: 2.95, tol: 0.02, hint: "R = 2GM / c². Then turn meters into km.",
      steps: ["2GM = 2 × 6.67 × 10⁻¹¹ × 1.99 × 10³⁰ = 2.65 × 10²⁰", "c² = 9.0 × 10¹⁶", "R = 2.65 × 10²⁰ ÷ 9.0 × 10¹⁶ ≈ 2,950 m ≈ 2.95 km, about 1.8 miles. The real Sun is about 865,000 miles across."] },
    { q: "Same thing for Earth (M = 5.97 × 10²⁴ kg). Find its Schwarzschild radius in millimeters.",
      unit: "mm", ans: 8.85, tol: 0.02, hint: "R = 2GM / c², then meters × 1,000 = mm.",
      steps: ["2GM = 2 × 6.67 × 10⁻¹¹ × 5.97 × 10²⁴ = 7.96 × 10¹⁴", "R = 7.96 × 10¹⁴ ÷ 9.0 × 10¹⁶ ≈ 0.00885 m", "≈ 8.85 mm. All of Earth squeezed to about the size of a marble."] }
  ],
  explain: { p: "Explain gravity the way Einstein did, without using the word 'force'. Then give at least one piece of evidence that it's true.",
    model: "In general relativity, mass and energy curve spacetime, the combined fabric of space and time. Objects in free fall aren't being pulled; they follow the straightest possible paths through that curved spacetime, and near a big mass like Earth those paths bend toward it, so an apple falls and the Moon orbits. Spacetime tells matter how to move, and matter tells spacetime how to curve. Evidence: in 1919 starlight passing the Sun during an eclipse bent by exactly the amount general relativity predicted. Others: GPS clocks running fast in weaker gravity, gravitational lensing, and LIGO detecting gravitational waves from merging black holes in 2015.",
    check: ["I said mass curves spacetime", "I said free-falling objects follow the straightest paths (no force)", "I gave at least one piece of evidence", "I didn't rely only on the trampoline picture"] }
}
];

// Formula sheet shown from the home screen.
var FORMULAS = [
  ["Speed of light", "c = 3.00 × 10⁸ m/s"],
  ["Lorentz factor", "γ = 1 / √(1 − v²/c²)"],
  ["Time dilation", "Δt = γ Δt₀   (Δt₀ = proper time, the shortest)"],
  ["Length contraction", "L = L₀ / γ   (L₀ = proper length, the longest)"],
  ["Velocity addition", "u = (v + u′) / (1 + v·u′/c²)"],
  ["Rest energy", "E₀ = mc²"],
  ["Mass defect", "Energy released = Δm · c²"],
  ["Kinetic energy", "KE = (γ − 1) mc²"],
  ["Schwarzschild radius", "R = 2GM / c²"],
  ["Nice numbers", "0.6c → γ = 1.25 · 0.8c → γ = 5/3 · 0.995c → γ ≈ 10"],
  ["GPS clocks", "+45 µs/day (gravity) − 7 µs/day (speed) = +38 µs/day"]
];

if (typeof module !== "undefined") module.exports = { RUNGS: RUNGS, FORMULAS: FORMULAS };
