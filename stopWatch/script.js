let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let running = false;
function formatTime(ms) {
  let totalSeconds = Math.floor(ms / 1000);
  let minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  let seconds = String(totalSeconds % 60).padStart(2, "0");
  let milliseconds = String(Math.floor((ms % 1000) / 10)).padStart(2, "0");
  return `${minutes}:${seconds}:${milliseconds}`;
}
function start() {
  if (!running) {
    running = true;
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(() => {
      elapsedTime = Date.now() - startTime;
      document.getElementById("display").textContent = formatTime(elapsedTime);
    }, 10);
  }
}
function pause() {
  running = false;
  clearInterval(timerInterval);
}
function reset() {
  running = false;
  clearInterval(timerInterval);
  elapsedTime = 0;
  document.getElementById("display").textContent = "00:00:00";
  document.getElementById("laps").innerHTML = "";
}
function lap() {
  if (running) {
    const lapTime = document.createElement("li");
    lapTime.textContent = `Lap ${document.getElementById("laps").children.length + 1} → ${formatTime(elapsedTime)}`;
    document.getElementById("laps").appendChild(lapTime);
  }
}