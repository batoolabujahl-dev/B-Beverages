// Define time zones
const timeZones = [
    { id: 'ny', name: 'America/New_York' },
    { id: 'london', name: 'Europe/London' },
    { id: 'paris', name: 'Europe/Paris' },
    { id: 'dubai', name: 'Asia/Dubai' },
    { id: 'tokyo', name: 'Asia/Tokyo' },
    { id: 'sydney', name: 'Australia/Sydney' },
    { id: 'amman', name: 'Asia/Amman' },
    { id: 'bangkok', name: 'Asia/Bangkok' },
    { id: 'saopaulo', name: 'America/Sao_Paulo' }
];

// Function to format time
function formatTime(date) {
    return date.toLocaleTimeString('en-US', { 
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
}

// Function to update all clocks
function updateClocks() {
    const now = new Date();

    // Update each timezone clock
    timeZones.forEach(tz => {
        const options = { timeZone: tz.name, hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' };
        const time = new Date().toLocaleTimeString('en-US', options);
        const clockElement = document.getElementById(`clock-${tz.id}`);
        if (clockElement) {
            clockElement.textContent = time;
        }
    });

    // Update local time
    const localTimeElement = document.getElementById('local-time');
    if (localTimeElement) {
        localTimeElement.textContent = formatTime(now);
    }

    // Update UTC time
    const utcTimeElement = document.getElementById('utc-time');
    if (utcTimeElement) {
        const utcTime = now.toLocaleTimeString('en-US', { 
            timeZone: 'UTC',
            hour12: false,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        utcTimeElement.textContent = utcTime;
    }
}

// Update clocks immediately on load
updateClocks();

// Update clocks every second
setInterval(updateClocks, 1000);

// Optional: Add blinking effect to colons
setInterval(() => {
    const clocks = document.querySelectorAll('.digital-clock');
    clocks.forEach(clock => {
        clock.style.opacity = clock.style.opacity === '0.5' ? '1' : '0.5';
    });
}, 500);

// Reset opacity after blinking
setTimeout(() => {
    const clocks = document.querySelectorAll('.digital-clock');
    clocks.forEach(clock => {
        clock.style.opacity = '1';
    });
}, 501);