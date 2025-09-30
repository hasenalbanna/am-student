let timerInterval;

function startTimer() {
    const durationInput = document.getElementById('duration');
    const duration = parseInt(durationInput.value);

    if (isNaN(duration) || duration <= 0) {
        document.getElementById('message').innerText = 'Please enter a valid duration.';
        return;
    }

    let timeRemaining = duration * 60; // Convert minutes to seconds
    clearInterval(timerInterval); // Clear any existing timer

    document.getElementById('message').innerText = '';
    updateTimerDisplay(timeRemaining);

    timerInterval = setInterval(() => {
        timeRemaining--;

        if (timeRemaining < 0) {
            clearInterval(timerInterval);
            document.getElementById('timerDisplay').innerText = 'Time is up!';
            return;
        }

        updateTimerDisplay(timeRemaining);
    }, 1000);
}

function updateTimerDisplay(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    document.getElementById('timerDisplay').innerText = `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
}
