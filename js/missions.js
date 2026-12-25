// Mission lessons are kept separate from the game logic so the explanations are easy to edit.
window.missions = [
  {
    name: "01 — First Contact", tag: "MISSION CONTROL", scene: "EXTERNAL CAMERA // BH-01",
    title: "So, what is a black hole?",
    text: "Before we get closer, let's understand what our instruments are detecting. A black hole is not an empty hole in space. It is an object or region where matter has been compressed so much that gravity becomes extremely strong.",
    lesson: [
      { heading: "A black hole is not a cosmic vacuum cleaner", body: "A black hole forms when enough mass is packed into a small enough region. Its gravity can become so strong that, inside a boundary called the event horizon, nothing can escape back out—not even light. But it does not automatically pull in everything around it. Far away, an object can orbit a black hole just as it can orbit any other object with the same mass." },
      { heading: "How can one form?", body: "One route is the collapse of the core of a massive star after it runs out of fuel. The core can no longer support itself against gravity, so it collapses. Some black holes are much more massive and are found at the centres of galaxies; scientists are still studying how these grew so large." },
      { heading: "What can we actually observe?", body: "We cannot see light coming from inside the event horizon. Instead, astronomers study the effects a black hole has on nearby stars, hot gas, and passing light. Those clues help reveal an object that is otherwise dark." }
    ],
    takeaway: "A black hole is identified by its extreme gravity and event horizon—not by being a hole that sucks in the whole universe.",
    question: "Which statement is the best description of a black hole?",
    choices: ["A giant empty hole that sucks in everything nearby", "A region of spacetime with an event horizon from which light cannot escape", "A star that is simply very dark"],
    answer: 1, hint: "Think about gravity and the boundary called the event horizon.",
    success: "Exactly. Objects can orbit a black hole from a safe distance."
  },
  {
    name: "02 — Bending Light", tag: "OPTICS LAB", scene: "GRAVITY SCANNER // LIGHT PATH",
    title: "Why does gravity bend light?",
    text: "Our telescope is detecting a distorted image behind the target. Let's investigate how gravity can change the route that light takes through the universe.",
    lesson: [
      { heading: "The path of light can be curved", body: "According to Einstein's general theory of relativity, mass and energy change the geometry of spacetime. Light travels along the straightest paths available in that curved geometry. To us, those paths can look bent when they pass near a massive object." },
      { heading: "A cosmic magnifying glass", body: "This effect is called gravitational lensing. A galaxy or cluster of galaxies between us and a more distant object can bend the distant object's light. The result can be a stretched arc, several images, or—when the alignment is just right—a ring called an Einstein ring." },
      { heading: "Why astronomers use it", body: "Lensing helps scientists study objects that are too faint or too far away to examine easily. It can also reveal the distribution of matter, including dark matter, because gravity responds to mass even when that matter does not shine." }
    ],
    takeaway: "Gravitational lensing happens because mass curves spacetime, changing the path that light follows.",
    type: "slider", min: 1, max: 10, value: 5, unit: "lens mass (illustrative)",
    experiment: "Move the control to change the strength of this simplified lensing illustration. It is a concept model, not a real calculation of a light ray.",
    question: "What causes gravitational lensing?",
    choices: ["Dust blocks part of the telescope", "Mass curves spacetime, changing the path of light", "Light slows down because it gets tired"],
    answer: 1, hint: "The effect is named after gravity, not dust or the light source.",
    success: "Right. Mass curves spacetime, and light follows paths through that curved spacetime."
  },
  {
    name: "03 — The Accretion Disk", tag: "SPECTROMETER", scene: "THERMAL CAMERA // DISK SCAN",
    title: "The bright ring is not the black hole itself",
    text: "The brightest feature in our scan is a swirling cloud of material. It is called an accretion disk, and it exists outside the event horizon.",
    lesson: [
      { heading: "What is an accretion disk?", body: "Gas, dust, and sometimes torn-apart stellar material can orbit a black hole. As this material gradually moves inward, it forms a flattened, rotating structure called an accretion disk. The disk is made of ordinary matter; it is not the surface of the black hole." },
      { heading: "Why does it glow?", body: "Particles in the disk move at high speeds and interact with one another. Friction-like processes and magnetic effects help convert gravitational energy into heat. The material can become extremely hot and release radiation, including visible light, ultraviolet light, and X-rays." },
      { heading: "Does all the material fall in?", body: "No. Some material can remain in orbit for a long time, and powerful outflows can carry some material away. The details depend on the black hole and its surroundings. The event horizon is still the boundary beyond which outward escape is impossible." }
    ],
    takeaway: "The accretion disk is hot material outside the event horizon. It can shine brightly even though the black hole itself does not emit light from inside that boundary.",
    question: "What is the glowing accretion disk made of?",
    choices: ["Material orbiting outside the event horizon", "The surface of the black hole", "Light escaping from inside the event horizon"],
    answer: 0, hint: "It is outside the event horizon and can be observed.",
    success: "Correct. The disk is surrounding material, not a solid surface."
  },
  {
    name: "04 — Curved Space", tag: "GRAVITY LAB", scene: "SPACETIME GRID // TEST AREA",
    title: "Space and time are connected",
    text: "The grid on our display is a way to picture a difficult idea: gravity is connected to the shape of spacetime itself.",
    lesson: [
      { heading: "What is spacetime?", body: "We experience three dimensions of space and one dimension of time. In relativity, they are treated together as spacetime. Massive objects change its geometry, and that geometry influences how objects move and how light travels." },
      { heading: "The rubber-sheet analogy", body: "You may have seen a heavy ball making a dip in a stretched sheet. It is a useful picture for imagining curvature, but it is only an analogy. Real spacetime has four dimensions, and it is not a sheet sagging into some hidden space." },
      { heading: "Why orbits happen", body: "Planets, stars, and spacecraft follow paths through spacetime. Around a massive object, those paths can curve. In everyday language we describe this as gravity pulling objects, while general relativity describes it through curved spacetime." }
    ],
    takeaway: "Mass and energy affect spacetime's geometry. The grid is only a visual analogy, not a literal picture of space.",
    type: "slider", min: 1, max: 10, value: 4, unit: "mass setting (illustrative)",
    experiment: "Move the mass setting and watch the grid-style display respond. The visual only represents the idea of stronger curvature; it does not solve Einstein's equations.",
    question: "What does this simplified model show when the mass setting increases?",
    choices: ["The model shows stronger curvature", "Space disappears", "Gravity switches off"],
    answer: 0, hint: "More mass means a stronger effect in this simple demonstration.",
    success: "That's it. Real general relativity is much more complex than a stretched sheet."
  },
  {
    name: "05 — The Event Horizon", tag: "BOUNDARY SCAN", scene: "RANGE FINDER // LIMIT LINE",
    title: "The point of no return",
    text: "We are scanning the most important boundary around a black hole. It is not a physical shell, but it changes what can communicate with the outside universe.",
    lesson: [
      { heading: "A boundary in spacetime", body: "The event horizon marks the boundary around a black hole beyond which events cannot send signals to distant observers. Once something crosses inward, every possible future path leads deeper in; there is no route back out to the distant universe." },
      { heading: "Not a solid surface", body: "An event horizon is not a wall, crust, or glowing edge. For a sufficiently large black hole, an astronaut crossing the horizon might not notice a special local surface at that exact moment. The important change is causal: signals from inside cannot reach the outside." },
      { heading: "Why light cannot escape", body: "Light always travels locally at the speed of light. The issue is not that light gets tired or is simply slowed until it stops. The geometry of spacetime inside the horizon is such that all future-directed paths point inward." }
    ],
    takeaway: "The event horizon is a one-way causal boundary—not the bright edge of the disk and not a solid shell.",
    question: "Which description of the event horizon is correct?",
    choices: ["A solid shell around the black hole", "A boundary beyond which escape to the outside is impossible", "The bright edge of the accretion disk"],
    answer: 1, hint: "It is a boundary, not a material surface.",
    success: "Correct. Signals from inside the event horizon cannot reach distant observers."
  },
  {
    name: "06 — Time Dilation", tag: "CLOCK COMPARISON", scene: "RELATIVITY LAB // TWO CLOCKS",
    title: "Gravity changes how clocks compare",
    text: "Our two test clocks do not agree. Relativity predicts that clocks at different gravitational strengths can tick at different rates when compared by distant observers.",
    lesson: [
      { heading: "Time is not measured identically everywhere", body: "In general relativity, gravity affects the passage of time. A clock deeper in a gravitational field ticks more slowly relative to a clock far away. This difference is called gravitational time dilation." },
      { heading: "A black-hole comparison", body: "Imagine one clock far from a black hole and another held at a fixed position outside its event horizon. When the clocks are compared, the closer clock has accumulated less time. The closer it is to the horizon, the larger this difference becomes in the idealised stationary comparison." },
      { heading: "It is not time travel", body: "The nearby clock does not feel broken or slow to the person beside it. Locally, it ticks normally. The difference appears when observers in different gravitational conditions compare their clocks. Real missions near black holes would also have to deal with enormous practical dangers." }
    ],
    takeaway: "A clock deeper in a gravitational field is measured to tick more slowly than a clock farther away.",
    question: "Compared with a clock far away, how does a clock closer to a black hole appear to tick to a distant observer?",
    choices: ["More slowly", "At exactly the same rate in every situation", "Backwards"],
    answer: 0, hint: "This effect is called gravitational time dilation.",
    success: "Yes. This difference between clock rates is gravitational time dilation."
  },
  {
    name: "07 — Final Transmission", tag: "MISSION DEBRIEF", scene: "COMMUNICATIONS // EARTH LINK",
    title: "Connect the discoveries",
    text: "Before sending our report to Earth, let's connect the ideas from the whole flight. Each discovery describes a different way black holes affect their surroundings.",
    lesson: [
      { heading: "What we learned", body: "A black hole has an event horizon, a boundary beyond which signals cannot escape to distant observers. Its gravity changes the paths of light through gravitational lensing and affects how clocks compare through gravitational time dilation." },
      { heading: "What we can observe", body: "The black hole itself is dark to outside observers, but its surroundings can be bright. Hot gas in an accretion disk can emit radiation, while nearby stars and background galaxies can reveal the black hole's gravitational influence." },
      { heading: "What scientists still investigate", body: "Astronomers continue to study how black holes grow, how they influence galaxies, and how matter behaves in extreme gravity. Telescopes, gravitational-wave detectors, and computer models provide different pieces of the picture." }
    ],
    takeaway: "Black holes are studied through their effects on matter, light, spacetime, and time itself.",
    question: "Which set of ideas did HORIZON-7 investigate?",
    choices: ["Lensing, accretion disks, spacetime curvature, event horizons and time dilation", "Weather, ocean tides and volcanoes", "Only the colours of distant stars"],
    answer: 0, hint: "Think back through the six research stops.",
    success: "Transmission received. You've connected the main discoveries from the HORIZON-7 research flight."
  }
];
