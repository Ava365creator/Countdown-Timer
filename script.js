document.addEventListener('DOMContentLoaded', () => {
    const startButton = document.getElementById('startButton');
    const eventDateInput = document.getElementById('eventDate');
    const eventTimeInput = document.getElementById('eventTime');
    
    let countdownInterval;

    function updateCountdown() {
        const eventDate = new Date(eventDateInput.value + ' ' + (eventTimeInput.value || '00:00'));
        const currentDate = new Date();

        if (eventDate <= currentDate) {
            clearInterval(countdownInterval);
            document.querySelectorAll('.countdown-item span:first-child').forEach(span => span.textContent = '0');
            return;
        }

        const timeDifference = eventDate - currentDate;
        
        // Calculate all time components
        const second = 1000;
        const minute = second * 60;
        const hour = minute * 60;
        const day = hour * 24;
        const month = day * 30.436875; // Average number of days in a month
        const year = day * 365.25; // Account for leap years

        const years = Math.floor(timeDifference / year);
        const months = Math.floor((timeDifference % year) / month);
        const days = Math.floor((timeDifference % month) / day);
        const hours = Math.floor((timeDifference % day) / hour);
        const minutes = Math.floor((timeDifference % hour) / minute);
        const seconds = Math.floor((timeDifference % minute) / second);

        // Update the display
        document.getElementById('years').textContent = years;
        document.getElementById('months').textContent = months;
        document.getElementById('days').textContent = days;
        document.getElementById('hours').textContent = hours;
        document.getElementById('minutes').textContent = minutes;
        document.getElementById('seconds').textContent = seconds;
    }

    startButton.addEventListener('click', () => {
        if (!eventDateInput.value) {
            alert('Please select an event date!');
            return;
        }

        // Clear any existing interval
        if (countdownInterval) {
            clearInterval(countdownInterval);
        }

        // Start the countdown
        updateCountdown();
        countdownInterval = setInterval(updateCountdown, 1000);
    });

    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    eventDateInput.setAttribute('min', today);
});