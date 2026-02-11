const POMODORO_MINUTES = 25;
const TOTAL_SECONDS = POMODORO_MINUTES * 60;
const CIRCUMFERENCE = 2 * Math.PI * 54;

const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const progressFill = document.getElementById('progressFill');

let totalSecondsRemaining = TOTAL_SECONDS;
let intervalId = null;
let isRunning = false;

function playAlarmSound() {
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.frequency.value = 880;
  oscillator.type = 'sine';
  gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 0.5);
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return {
    minutes: mins.toString().padStart(2, '0'),
    seconds: secs.toString().padStart(2, '0'),
  };
}

function updateDisplay() {
  const { minutes, seconds } = formatTime(totalSecondsRemaining);
  minutesEl.textContent = minutes;
  secondsEl.textContent = seconds;

  const progress = totalSecondsRemaining / TOTAL_SECONDS;
  const offset = CIRCUMFERENCE * (1 - progress);
  progressFill.style.strokeDashoffset = offset;
}

function tick() {
  if (totalSecondsRemaining <= 0) {
    playAlarmSound();
    stopTimer();
    return;
  }
  totalSecondsRemaining--;
  updateDisplay();
}

function startTimer() {
  if (isRunning) return;
  isRunning = true;
  startBtn.textContent = 'Pause';
  startBtn.classList.add('running');

  intervalId = setInterval(tick, 1000);
}

function pauseTimer() {
  if (!isRunning) return;
  isRunning = false;
  startBtn.textContent = 'Start';
  startBtn.classList.remove('running');
  clearInterval(intervalId);
  intervalId = null;
}

function stopTimer() {
  isRunning = false;
  startBtn.textContent = 'Start';
  startBtn.classList.remove('running');
  clearInterval(intervalId);
  intervalId = null;
}


function resetTimer() {
  pauseTimer();
  totalSecondsRemaining = TOTAL_SECONDS;
  updateDisplay();
}

startBtn.addEventListener('click', () => {
  if (isRunning) {
    pauseTimer();
  } else {
    startTimer();
  }
});

resetBtn.addEventListener('click', resetTimer);

updateDisplay();
