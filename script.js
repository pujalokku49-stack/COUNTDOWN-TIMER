// DOM references
const hoursInput = document.getElementById("hours");
const minutesInput = document.getElementById("minutes");
const secondsInput = document.getElementById("seconds");

const display = document.getElementById("display");
const statusMsg = document.getElementById("statusMsg");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

// state
let totalSeconds = 0;
let intervalId = null;

// get total seconds from inputs
function getTotalSeconds() {
  const h = parseInt(hoursInput.value, 10) || 0;
  const m = parseInt(minutesInput.value, 10) || 0;
  const s = parseInt(secondsInput.value, 10) || 0;
  return h * 3600 + m * 60 + s;
}

// show time on screen
function renderTime(secondsLeft) {
  const h = Math.floor(secondsLeft / 3600);
  const m = Math.floor((secondsLeft % 3600) / 60);
  const s = secondsLeft % 60;

  const hh = String(h).padStart(2, "0");
  const mm = String(m).padStart(2, "0");
  const ss = String(s).padStart(2, "0");

  display.textContent = `${hh}:${mm}:${ss}`; // DOM text update[web:29][web:31]
}

// start
function startTimer() {
  if (intervalId !== null) return; // already running

  if (totalSeconds === 0) {
    totalSeconds = getTotalSeconds();
  }

  if (totalSeconds <= 0) {
    alert("Please enter a time greater than 0 seconds.");
    return;
  }

  statusMsg.textContent = "";
  renderTime(totalSeconds);

  intervalId = setInterval(() => { // periodic callback[web:18][web:60]
    totalSeconds--;

    if (totalSeconds <= 0) {
      clearInterval(intervalId); // stop when finished[web:12][web:15]
      intervalId = null;
      totalSeconds = 0;
      renderTime(0);
      statusMsg.textContent = "Time's up!";
      alert("Time's up!");
    } else {
      renderTime(totalSeconds);
    }
  }, 1000);
}

// pause
function pauseTimer() {
  if (intervalId !== null) {
    clearInterval(intervalId);
    intervalId = null;
    statusMsg.textContent = "Paused.";
  }
}

// reset
function resetTimer() {
  clearInterval(intervalId);
  intervalId = null;
  totalSeconds = 0;
  hoursInput.value = 0;
  minutesInput.value = 0;
  secondsInput.value = 0;
  renderTime(0);
  statusMsg.textContent = "";
}

// events
startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

// initial UI
renderTime(0);



