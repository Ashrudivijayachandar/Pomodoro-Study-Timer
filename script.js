// Variables
var timeLeft = 25 * 60;
var timerInterval;
var isRunning = false;
var currentMode = 'focus';
var completedSessions = 0;
var customMinutes = 25;

// Load saved sessions from localStorage
if (localStorage.getItem('pomodoroSessions')) {
    completedSessions = localStorage.getItem('pomodoroSessions');
    document.getElementById('sessionCount').textContent = completedSessions;
}

// Set custom time
function setCustomTime() {
    var inputValue = document.getElementById('customTime').value;
    
    if (inputValue < 1) {
        alert('Please enter a time of at least 1 minute!');
        return;
    }
    
    if (inputValue > 120) {
        alert('Maximum time is 120 minutes!');
        return;
    }
    
    customMinutes = inputValue;
    timeLeft = customMinutes * 60;
    pauseTimer();
    updateDisplay();
    document.getElementById('timeSettings').style.display = 'none';
    alert('Timer set to ' + customMinutes + ' minutes!');
}

// Update timer display
function updateDisplay() {
    var minutes = Math.floor(timeLeft / 60);
    var seconds = timeLeft % 60;
    
    if (seconds < 10) {
        seconds = '0' + seconds;
    }
    
    document.getElementById('timer').textContent = minutes + ':' + seconds;
}

// Start timer
function startTimer() {
    if (!isRunning) {
        document.getElementById('timeSettings').style.display = 'none';
        isRunning = true;
        timerInterval = setInterval(function() {
            timeLeft--;
            updateDisplay();
            
            if (timeLeft === 0) {
                clearInterval(timerInterval);
                isRunning = false;
                alert('Time is up!');
                
                if (currentMode === 'focus') {
                    completedSessions++;
                    document.getElementById('sessionCount').textContent = completedSessions;
                    localStorage.setItem('pomodoroSessions', completedSessions);
                }
                
                resetTimer();
            }
        }, 1000);
    }
}

// Pause timer
function pauseTimer() {
    clearInterval(timerInterval);
    isRunning = false;
}

// Reset timer
function resetTimer() {
    clearInterval(timerInterval);
    isRunning = false;
    
    timeLeft = customMinutes * 60;
    
    document.getElementById('timeSettings').style.display = 'block';
    updateDisplay();
}

// Switch to focus mode
function switchToFocus() {
    currentMode = 'focus';
    customMinutes = 25;
    timeLeft = 25 * 60;
    document.getElementById('timerLabel').textContent = 'Focus Time';
    document.getElementById('customTime').value = 25;
    pauseTimer();
    document.getElementById('timeSettings').style.display = 'block';
}

// Switch to break mode
function switchToBreak() {
    currentMode = 'break';
    customMinutes = 5;
    timeLeft = 5 * 60;
    document.getElementById('timerLabel').textContent = 'Break Time';
    document.getElementById('customTime').value = 5;
    pauseTimer();
    updateDisplay();
    document.getElementById('timeSettings').style.display = 'block'
    updateDisplay();
}

// Clear stats
function clearStats() {
    if (confirm('Clear your stats?')) {
        completedSessions = 0;
        document.getElementById('sessionCount').textContent = completedSessions;
        localStorage.setItem('pomodoroSessions', completedSessions);
    }
}
