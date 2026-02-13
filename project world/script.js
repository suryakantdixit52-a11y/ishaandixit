let timer;
let totalSeconds;
let initialSeconds;
let isRunning = false;

function updateDisplay() {
    let minutes = Math.floor(totalSeconds / 60);
    let seconds = totalSeconds % 60;

    document.getElementById("timerDisplay").innerText =
        (minutes < 10 ? "0" : "") + minutes + ":" +
        (seconds < 10 ? "0" : "") + seconds;

    let progress = ((initialSeconds - totalSeconds) / initialSeconds) * 100;
    document.getElementById("progressBar").style.width = progress + "%";
}

function startTimer() {
    if (isRunning) return;

    if (!totalSeconds || totalSeconds <= 0) {
        let minutes = document.getElementById("minutesInput").value;
        totalSeconds = minutes * 60;
        initialSeconds = totalSeconds;
    }

    isRunning = true;

    timer = setInterval(() => {
        if (totalSeconds > 0) {
            totalSeconds--;
            updateDisplay();
        } else {
            clearInterval(timer);
            isRunning = false;
            completeSession();
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timer);
    isRunning = false;
}

function resetTimer() {
    clearInterval(timer);
    isRunning = false;

    let minutes = document.getElementById("minutesInput").value;
    totalSeconds = minutes * 60;
    initialSeconds = totalSeconds;

    updateDisplay();
    document.getElementById("progressBar").style.width = "0%";
}

function completeSession() {
    alert("Session Complete!");

    let sessions = localStorage.getItem("sessions") || 0;
    sessions++;
    localStorage.setItem("sessions", sessions);

    let streak = localStorage.getItem("streak") || 0;
    streak++;
    localStorage.setItem("streak", streak);

    loadStats();
}

function loadStats() {
    let sessions = localStorage.getItem("sessions") || 0;
    let streak = localStorage.getItem("streak") || 0;

    document.getElementById("sessions").innerText =
        "Sessions Completed: " + sessions;

    document.getElementById("streak").innerText =
        "Current Streak: " + streak + " days";
}

function toggleMode() {
    document.body.classList.toggle("light");
}

window.onload = function() {
    totalSeconds = document.getElementById("minutesInput").value * 60;
    initialSeconds = totalSeconds;
    updateDisplay();
    loadStats();
};
