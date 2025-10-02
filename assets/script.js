let timer;
let hours = 0;
let minutes = 0;
let seconds = 0;
let milliseconds = 0;
let running = false;


const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const themeBtn = document.getElementById("theme");
const lapsList = document.getElementById("laps");

// Format numbers with leading zeros
function formatTime(unit, length = 2){
    return unit.toString().padStart(length, "0");
}

function updateDisplay(){
    display.textContent = 
    `${formatTime(hours)}:${formatTime(minutes)}:${formatTime(seconds)}.${formatTime(milliseconds, 2)}`;
}

function startTimer(){
    if (!running) {
        running = true;
        timer = setInterval(() => {
            milliseconds += 1;
            
            if (milliseconds === 100){
                milliseconds = 0;
                seconds++;
            }
            if (seconds === 60){
                seconds = 0;
                minutes++;
            }
            if (minutes === 60){
                minutes = 0;
                hours++;
            }
            updateDisplay();
        }, 10); //update every 10 milliseconds
    }
}

function stopTimer(){
    clearInterval(timer);
    running = false;
}

function resetTimer(){
    clearInterval(timer);
    running = false;
    hours = minutes = seconds = milliseconds = 0;
    updateDisplay();
    lapsList.innerHTML = ""; //clear laps
}

function recordLap(){
    if (running) {
        const lapTime = display.textContent;
        const li = document.createElement("li");
        li.textContent = `Lap ${lapsList.children.lenght + 1}: ${lapTime}`;
        lapsList.prepend(li); //Latest lap at the top
    }
}

function toggleTheme(){
    document.body.classList.toggle("dark");
    document.body.classList.toggle("light");
}

// Button event listeners
startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);
lapBtn.addEventListener("click", recordLap);
themeBtn.addEventListener("click", toggleTheme);

// Initialize Display
updateDisplay();