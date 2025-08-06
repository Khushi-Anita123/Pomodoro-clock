let sessionPeriod = 25;
let breakPeriod = 5;
let isSession = true;
let timeLeft = sessionPeriod * 60;
let timerInterval;
let isRunning = false;
let sessionCount = 1;

// Update Display
function updateDisplay(minutes, seconds) {
  document.getElementById("minute").innerText = String(minutes).padStart(2, '0');
  document.getElementById("second").innerText = String(seconds).padStart(2, '0');
}

// Update session/break minutes
function updateTimeDisplays() {
  document.getElementById("sessionminute").innerText = String(sessionPeriod).padStart(2, '0');
  document.getElementById("breakminute").innerText = String(breakPeriod).padStart(2, '0');
}

// Button Handlers
document.getElementById("sessionplus").onclick = () => {
  if (sessionPeriod < 60) sessionPeriod++;
  updateTimeDisplays();
};
document.getElementById("sessionminus").onclick = () => {
  if (sessionPeriod > 1) sessionPeriod--;
  updateTimeDisplays();
};
document.getElementById("breakplus").onclick = () => {
  if (breakPeriod < 30) breakPeriod++;
  updateTimeDisplays();
};
document.getElementById("breakminus").onclick = () => {
  if (breakPeriod > 1) breakPeriod--;
  updateTimeDisplays();
};

document.querySelector(".start").onclick = () => {
  if (!isRunning) {
    isRunning = true;
    document.querySelector(".pause").style.display = "inline-block";
    document.querySelector(".start").style.display = "none";
    disableButtons();

    timeLeft = (isSession ? sessionPeriod : breakPeriod) * 60;
    startTimer();
  }
};

document.querySelector(".pause").onclick = () => {
  clearInterval(timerInterval);
  isRunning = false;
  document.querySelector(".pause").style.display = "none";
  document.querySelector(".start").style.display = "inline-block";
};

document.querySelector(".reset").onclick = () => {
  clearInterval(timerInterval);
  isRunning = false;
  isSession = true;
  sessionCount = 1;
  document.getElementById("session").innerText = "Session";
  document.getElementById("sessioncount").innerText = sessionCount;
  document.getElementById("div1").style.boxShadow = "1px 1px 5px 4px #0a0dea";
  updateDisplay(sessionPeriod, 0);
  enableButtons();
  document.querySelector(".pause").style.display = "none";
  document.querySelector(".start").style.display = "inline-block";
};

function startTimer() {
  timerInterval = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
      let minutes = Math.floor(timeLeft / 60);
      let seconds = timeLeft % 60;
      updateDisplay(minutes, seconds);
    } else {
      clearInterval(timerInterval);
      isSession = !isSession;

      if (isSession) {
        sessionCount++;
        document.getElementById("session").innerText = "Session";
        document.getElementById("div1").style.boxShadow = "1px 1px 5px 4px #0a0dea";
        document.getElementById("sessioncount").innerText = sessionCount;
        timeLeft = sessionPeriod * 60;
      } else {
        document.getElementById("session").innerText = "Break!!";
        document.getElementById("div1").style.boxShadow = "1px 1px 5px 4px red";
        timeLeft = breakPeriod * 60;
      }

      startTimer();
    }
  }, 1000);
}

function disableButtons() {
  ["sessionplus", "sessionminus", "breakplus", "breakminus"].forEach(id => {
    document.getElementById(id).disabled = true;
  });
}

function enableButtons() {
  ["sessionplus", "sessionminus", "breakplus", "breakminus"].forEach(id => {
    document.getElementById(id).disabled = false;
  });
}
