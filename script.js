const timeDisplay = document.getElementById("timeDisplay");
const startBtn = document.getElementById("startBtn");
const lapBtn = document.getElementById("lapBtn");
const resetBtn = document.getElementById("resetBtn");
const lapsList = document.getElementById("lapsList");

let running = false;
let startTimestamp = 0;
let accumulated = 0;
let intervalId = null;
let laps = [];

function formatTime(ms) {
  const totalCentis = Math.floor(ms / 10);
  const minutes = Math.floor(totalCentis / 6000);
  const seconds = Math.floor((totalCentis % 6000) / 100);
  const centis = totalCentis % 100;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${String(centis).padStart(2, "0")}`;
}

function currentElapsed() {
  return accumulated + (running ? performance.now() - startTimestamp : 0);
}

function updateDisplay() {
  timeDisplay.textContent = formatTime(currentElapsed());
}

function start() {
  running = true;
  startTimestamp = performance.now();
  intervalId = setInterval(updateDisplay, 30);
  startBtn.textContent = "Pause";
  startBtn.classList.add("running");
  lapBtn.disabled = false;
}

function pause() {
  running = false;
  accumulated += performance.now() - startTimestamp;
  clearInterval(intervalId);
  startBtn.textContent = "Weiter";
  startBtn.classList.remove("running");
  lapBtn.disabled = true;
  updateDisplay();
}

function reset() {
  running = false;
  clearInterval(intervalId);
  accumulated = 0;
  laps = [];
  startBtn.textContent = "Start";
  startBtn.classList.remove("running");
  lapBtn.disabled = true;
  lapsList.innerHTML = "";
  updateDisplay();
}

function addLap() {
  const elapsed = currentElapsed();
  const previous = laps.length ? laps[laps.length - 1].total : 0;
  const split = elapsed - previous;
  laps.push({ total: elapsed, split });

  const li = document.createElement("li");
  li.innerHTML = `<span class="lap-number">Runde ${laps.length}</span><span>${formatTime(split)}</span><span>${formatTime(elapsed)}</span>`;
  lapsList.prepend(li);
}

startBtn.addEventListener("click", () => (running ? pause() : start()));
lapBtn.addEventListener("click", addLap);
resetBtn.addEventListener("click", reset);

updateDisplay();
