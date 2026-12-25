(() => {
  const $ = (selector) => document.querySelector(selector);
  const missions = window.missions;

  const visualLessons = [
    [`<svg viewBox="0 0 640 230"><defs><radialGradient id="sg"><stop stop-color="#fff4bd"/><stop offset=".6" stop-color="#ff9b43"/><stop offset="1" stop-color="#ed5145" stop-opacity="0"/></radialGradient></defs><circle cx="130" cy="112" r="80" fill="url(#sg)"/><path d="M235 112H365m-15-12 15 12-15 12" fill="none" stroke="#65d9f5" stroke-width="4"/><circle cx="490" cy="112" r="88" fill="none" stroke="#ffad62" stroke-width="15" opacity=".7"/><circle cx="490" cy="112" r="57" fill="#02030a"/><g fill="#eaf4ff" font-size="17"><text x="85" y="220">MASSIVE STAR</text><text x="425" y="220">BLACK HOLE</text></g></svg>`, "A massive star's core collapses. If enough mass is packed into a small enough space, a black hole can form.", "Not a cosmic vacuum cleaner — objects can orbit from far away."],
    [`<svg viewBox="0 0 640 230"><circle cx="320" cy="115" r="45" fill="#02030a" stroke="#ffb45f" stroke-width="3"/><g fill="none" stroke-width="4"><path d="M20 45C190 45 190 95 275 95S430 45 620 45" stroke="#65d9f5"/><path d="M20 185C190 185 190 135 275 135S430 185 620 185" stroke="#b49aff"/><path d="M20 115C190 115 225 15 320 15S450 115 620 115" stroke="#ffbd70" stroke-dasharray="8 7"/></g><g fill="#eaf4ff" font-size="16"><text x="20" y="25">DISTANT LIGHT</text><text x="430" y="218">BENT PATHS</text></g></svg>`, "A massive object bends the path of light. The result can be arcs, multiple images or a bright ring.", "Gravitational lensing is like a cosmic magnifying glass."],
    [`<svg viewBox="0 0 640 230"><ellipse cx="320" cy="115" rx="245" ry="67" fill="none" stroke="#ffad62" stroke-width="30" opacity=".85" transform="rotate(-12 320 115)"/><ellipse cx="320" cy="115" rx="190" ry="48" fill="none" stroke="#fff0ae" stroke-width="7" opacity=".9" transform="rotate(-12 320 115)"/><ellipse cx="320" cy="115" rx="85" ry="40" fill="#02030a" stroke="#ffca7a" stroke-width="3"/><text x="225" y="218" fill="#eaf4ff" font-size="16">HOT GAS IN ORBIT</text></svg>`, "Gas spirals around the black hole. The hot material glows; the dark centre is not the disk.", "The accretion disk sits OUTSIDE the event horizon."],
    [`<svg viewBox="0 0 640 230"><g fill="none" stroke="#65d9f5" stroke-width="2" opacity=".8"><path d="M30 30Q230 30 320 95Q410 30 610 30M30 70Q220 70 320 120Q420 70 610 70M30 110Q220 110 320 140Q420 110 610 110M30 150Q220 150 320 160Q420 150 610 150M30 195Q230 195 320 175Q410 195 610 195"/><path d="M60 20Q60 120 60 210M150 20Q150 95 250 145Q320 175 320 210M240 20Q240 80 300 140Q340 175 340 210M400 20Q400 80 340 140Q300 175 300 210M490 20Q490 120 490 210M580 20Q580 120 580 210"/></g><circle cx="320" cy="115" r="24" fill="#ffad62"/></svg>`, "Mass changes spacetime's geometry. Nearby objects follow curved paths through it.", "The rubber-sheet picture is an analogy — real spacetime has four dimensions."],
    [`<svg viewBox="0 0 640 230"><circle cx="320" cy="115" r="86" fill="#02030a" stroke="#ffb45f" stroke-width="4"/><circle cx="320" cy="115" r="103" fill="none" stroke="#ff8b52" stroke-width="2" stroke-dasharray="5 8"/><g stroke="#65d9f5" stroke-width="4" fill="none"><path d="M30 55H205l35 35M30 175H205l35-35M405 55l-35 35 35 35M405 175l-35-35 35-35"/></g><g fill="#eaf4ff" font-size="16"><text x="25" y="30">OUTSIDE</text><text x="260" y="220">EVENT HORIZON</text><text x="440" y="120">NO EXIT</text></g></svg>`, "Cross the event horizon and every future path leads inward. No signal can get back out.", "It's a boundary in spacetime, not a solid wall."],
    [`<svg viewBox="0 0 640 230"><circle cx="155" cy="110" r="52" fill="#101d32" stroke="#65d9f5" stroke-width="4"/><circle cx="485" cy="110" r="52" fill="#101d32" stroke="#b49aff" stroke-width="4"/><path d="M155 110V72M155 110l27 12M485 110V86M485 110l14 17" stroke="white" stroke-width="4" stroke-linecap="round"/><circle cx="320" cy="110" r="30" fill="#02030a" stroke="#ffad62" stroke-width="3"/><g fill="#eaf4ff" font-size="16"><text x="108" y="205">FAR CLOCK</text><text x="430" y="205">NEAR CLOCK</text></g></svg>`, "A clock closer to a black hole ticks more slowly compared with a clock far away.", "Each clock feels normal locally — the difference appears when they are compared."],
    [`<svg viewBox="0 0 640 230"><circle cx="320" cy="115" r="48" fill="#02030a" stroke="#ffb45f" stroke-width="4"/><circle cx="320" cy="115" r="85" fill="none" stroke="#ff9c56" stroke-width="3" stroke-dasharray="5 8"/><g stroke-width="3" fill="none"><path d="M320 15V50M320 180V215M220 115H255M385 115H420" stroke="#65d9f5"/><path d="M250 45l25 25M365 160l25 25M390 45l-25 25M275 160l-25 25" stroke="#b49aff"/></g><g fill="#eaf4ff" font-size="16"><text x="278" y="14">LIGHT</text><text x="438" y="120">TIME</text><text x="260" y="225">SPACETIME</text></g></svg>`, "Black holes reveal themselves through their effects on light, matter, stars and time.", "We detect their surroundings and gravitational effects — not light escaping from inside."]
  ];
  const nav = $("#missionNav");
  let current = 0;
  let score = 0;
  let answered = new Set();
  let selectedChoice = null;
  let startedAt = 0;
  let missionTimer;
  let actionMode = "check";

  // A small starfield makes the background feel less empty.
  const canvas = $("#stars");
  const ctx = canvas.getContext("2d");
  let stars = [];
  function resizeStars() {
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = innerWidth * scale;
    canvas.height = innerHeight * scale;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    stars = Array.from({ length: Math.min(160, Math.floor(innerWidth / 7)) }, () => ({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      size: Math.random() * 1.3 + 0.2,
      alpha: Math.random() * 0.6 + 0.2
    }));
  }
  function drawStars() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    stars.forEach((star) => {
      ctx.fillStyle = `rgba(190,220,255,${star.alpha})`;
      ctx.fillRect(star.x, star.y, star.size, star.size);
    });
    requestAnimationFrame(drawStars);
  }
  resizeStars();
  addEventListener("resize", resizeStars);
  drawStars();

  function buildNav() {
    nav.innerHTML = "";
    missions.forEach((mission, index) => {
      const button = document.createElement("button");
      button.className = "mission-link" + (index === current ? " active" : "") + (answered.has(index) ? " done" : "");
      button.innerHTML = `<span>${String(index + 1).padStart(2, "0")}</span>${mission.name.slice(5)}`;
      button.addEventListener("click", () => {
        if (index <= Math.max(...answered, -1) + 1) showMission(index);
        else showFeedback("Finish the current mission first to unlock this one.", false);
      });
      nav.appendChild(button);
    });
  }

  function showMission(index) {
    current = index;
    selectedChoice = null;
    const mission = missions[index];
    $("#missionName").textContent = "Mission " + mission.name;
    $("#missionCount").textContent = String(index + 1).padStart(2, "0") + " / 07";
    $("#sceneLabel").textContent = mission.scene;
    $("#storyTag").textContent = mission.tag;
    $("#storyTitle").textContent = mission.title;
    $("#storyText").textContent = "";
    const lesson = $("#lessonContent");
    const [diagram, caption, fact] = visualLessons[index];
    lesson.innerHTML = `<div class="visual-lesson"><div class="visual-art">${diagram}</div><div class="visual-caption">${caption}</div><div class="visual-fact"><span>QUICK FACT</span>${fact}</div></div>`;
    $("#sceneInfo").innerHTML = mission.scene.split("//")[0] + "<br><b>BH-01</b>";
    $("#feedback").textContent = "";
    actionMode = "check";
    $("#actionButton").textContent = "CHECK YOUR UNDERSTANDING →";
    $("#interaction").innerHTML = "";

    if (mission.type === "slider") {
      const wrapper = document.createElement("div");
      wrapper.className = "slider-row";
      wrapper.innerHTML = `<label for="experimentSlider">${mission.unit.toUpperCase()}</label><strong id="sliderValue">${mission.value}</strong>`;
      const slider = document.createElement("input");
      slider.type = "range"; slider.id = "experimentSlider"; slider.min = mission.min; slider.max = mission.max; slider.value = mission.value;
      slider.addEventListener("input", () => {
        $("#sliderValue").textContent = slider.value;
        const strength = Number(slider.value);
        $("#sceneHole").style.transform = `translate(-50%, -50%) scale(${0.82 + strength / 35})`;
      });
      wrapper.appendChild(slider);
      if (mission.experiment) {
        const note = document.createElement("p");
        note.className = "experiment-note";
        note.textContent = mission.experiment;
        wrapper.appendChild(note);
      }
      $("#interaction").appendChild(wrapper);
    }

    const list = document.createElement("div");
    list.className = "choice-list";
    mission.choices.forEach((choice, choiceIndex) => {
      const button = document.createElement("button");
      button.className = "choice";
      button.textContent = String.fromCharCode(65 + choiceIndex) + ". " + choice;
      button.addEventListener("click", () => {
        selectedChoice = choiceIndex;
        list.querySelectorAll(".choice").forEach((item) => item.classList.remove("selected"));
        button.classList.add("selected");
      });
      list.appendChild(button);
    });
    $("#interaction").appendChild(list);
    $("#objective").textContent = mission.title;
    $("#progress").style.width = (index / missions.length * 100) + "%";
    $("#powerValue").textContent = Math.max(55, 87 - index * 4) + "%";
    $("#powerMeter").style.width = Math.max(55, 87 - index * 4) + "%";
    buildNav();
  }

  function showFeedback(message, success = true) {
    $("#feedback").textContent = message;
    $("#feedback").style.color = success ? "#83dfb2" : "#ffb18f";
  }

  function checkAnswer() {
    if (selectedChoice === null) {
      showFeedback("Choose an answer first. No rush.", false);
      return;
    }
    const mission = missions[current];
    if (selectedChoice === mission.answer) {
      if (!answered.has(current)) score += 1;
      answered.add(current);
      $("#score").textContent = score;
      showFeedback(mission.success);
      buildNav();
      actionMode = "next";
      $("#actionButton").textContent = current === missions.length - 1 ? "VIEW MISSION REPORT →" : "NEXT MISSION →";
    } else {
      showFeedback("Not quite. Have another look at the explanation and try again.", false);
    }
  }

  function finishMission() {
    $("#game").classList.add("hidden");
    $("#endScreen").classList.remove("hidden");
    const elapsed = Math.max(1, Math.round((Date.now() - startedAt) / 60000));
    $("#report").innerHTML = `<div>MISSIONS COMPLETED<b>7 / 7</b></div><div>DISCOVERIES<b>${score} / 7</b></div><div>FLIGHT TIME<b>${elapsed} min</b></div>`;
    clearInterval(missionTimer);
  }

  $("#beginButton").addEventListener("click", () => {
    $("#intro").classList.add("hidden");
    $("#game").classList.remove("hidden");
    startedAt = Date.now();
    clearInterval(missionTimer);
    missionTimer = setInterval(() => {
      const seconds = Math.floor((Date.now() - startedAt) / 1000);
      $("#missionClock").textContent = "T+" + String(Math.floor(seconds / 60)).padStart(2, "0") + ":" + String(seconds % 60).padStart(2, "0");
    }, 1000);
    showMission(0);
  });
  $("#actionButton").addEventListener("click", () => {
    if (actionMode === "next") {
      if (current === missions.length - 1) finishMission();
      else showMission(current + 1);
    } else {
      checkAnswer();
    }
  });
  $("#hintButton").addEventListener("click", () => showFeedback(missions[current].hint, false));
  $("#replayButton").addEventListener("click", () => {
    current = 0; score = 0; answered = new Set(); selectedChoice = null;
    $("#score").textContent = "0";
    $("#endScreen").classList.add("hidden");
    $("#game").classList.remove("hidden");
    startedAt = Date.now();
    clearInterval(missionTimer);
    missionTimer = setInterval(() => {
      const seconds = Math.floor((Date.now() - startedAt) / 1000);
      $("#missionClock").textContent = "T+" + String(Math.floor(seconds / 60)).padStart(2, "0") + ":" + String(seconds % 60).padStart(2, "0");
    }, 1000);
    showMission(0);
  });
  $("#soundButton").addEventListener("click", (event) => {
    event.currentTarget.textContent = event.currentTarget.textContent.includes("OFF") ? "SOUND: ON (VISUAL MODE)" : "SOUND: OFF";
  });
})();
