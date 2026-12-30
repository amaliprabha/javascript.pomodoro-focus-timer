
// GET HTML ELEMENTS

const timerDisplay = document.getElementById("timer");
const statusDisplay = document.getElementById("status");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const sessionsDisplay = document.getElementById("sessions");
const progressBar = document.getElementById("progress");
const modeButtons = document.querySelectorAll(".mode");


// TIMER VARIABLES

let timeLeft = 25 * 60;
let totalTime = 25 * 60;
let timerInterval = null;

let completedSessions = 0;
let currentMode = "focus";

let soundEnabled = true;

// SOUND NOTIFICATION

let audioContext = null;

function playSound() {
    
    if (!soundEnabled) {
    return;
    }

    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }

    audioContext.resume();

    for (let i = 0; i < 3; i++) {

        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        oscillator.frequency.value = 700;
        oscillator.type = "sine";

        gain.gain.setValueAtTime(0.2, audioContext.currentTime + i * 0.4);
        gain.gain.exponentialRampToValueAtTime(
            0.001,
            audioContext.currentTime + i * 0.4 + 0.3
        );

        oscillator.start(audioContext.currentTime + i * 0.4);
        oscillator.stop(audioContext.currentTime + i * 0.4 + 0.3);
    }
}


// UPDATE TIMER DISPLAY

function updateTimer() {

    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    timerDisplay.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

    let progress =
        ((totalTime - timeLeft) / totalTime) * 100;

    progressBar.style.width = progress + "%";
}


// CHANGE TIMER MODE

function changeMode(mode) {

    clearInterval(timerInterval);
    timerInterval = null;

    currentMode = mode;
     document.getElementById("currentMode").textContent =
     mode === "focus" ? "Focus" :
     mode === "short" ? "Short Break" :
     "Long Break";

    let minutes;

    if (mode === "focus") {
        minutes = 25;
        statusDisplay.textContent = "Time to focus!";
    }
    else if (mode === "short") {
        minutes = 5;
        statusDisplay.textContent = "Take a short break!";
    }
    else {
        minutes = 15;
        statusDisplay.textContent = "Enjoy your long break!";
    }

    timeLeft = minutes * 60;
    totalTime = timeLeft;

    modeButtons.forEach(function(button) {

        button.classList.remove("active");

        if (button.dataset.mode === mode) {
            button.classList.add("active");
        }

    });

    updateTimer();
}


// START TIMER

function startTimer() {

    if (timerInterval !== null) {
        return;
    }

    statusDisplay.textContent =
        currentMode === "focus"
        ? "Stay focused!"
        : "Enjoy your break!";

    timerInterval = setInterval(function() {

        if (timeLeft > 0) {

            timeLeft--;

            updateTimer();

        }
        else {

            clearInterval(timerInterval);
            timerInterval = null;

            // PLAY COMPLETION SOUND

            playSound();

            // AUTOMATIC MODE SWITCHING

            if (currentMode === "focus") {

                completedSessions++;

                sessionsDisplay.textContent = completedSessions;

                if (completedSessions % 4 === 0) {

                    changeMode("long");

                }
                else {

                    changeMode("short");

                }

            }
            else {

                changeMode("focus");

            }

            // AUTOMATICALLY START NEXT SESSION

            startTimer();

        }

    }, 1000);
}


// PAUSE TIMER

function pauseTimer() {

    clearInterval(timerInterval);
    timerInterval = null;

    statusDisplay.textContent = "Timer paused";
}


// RESET TIMER

function resetTimer() {

    clearInterval(timerInterval);
    timerInterval = null;

    timeLeft = totalTime;

    statusDisplay.textContent = "Ready to start?";

    updateTimer();
}


// MANUAL MODE SELECTION

modeButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        changeMode(button.dataset.mode);

    });

});


// BUTTON EVENTS

startBtn.addEventListener("click", startTimer);

pauseBtn.addEventListener("click", pauseTimer);

resetBtn.addEventListener("click", resetTimer);


// INITIAL DISPLAY

updateTimer();


// DARK / LIGHT MODE

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {

        themeBtn.textContent = "🌙 Dark Mode";

    } else {

        themeBtn.textContent = "☀️ Light Mode";

    }

});


// SOUND ON / OFF BUTTON

const soundToggle = document.getElementById("soundToggle");

soundToggle.addEventListener("click", function() {

    soundEnabled = !soundEnabled;

    if (soundEnabled) {

        soundToggle.textContent = "🔊 Sound On";

    } else {

        soundToggle.textContent = "🔇 Sound Off";

    }

});

