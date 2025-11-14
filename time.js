// Timezone configuration for three countries
const clockConfigs = [
  { selector: '.clock_naija', zone: 'Africa/Lagos', label: 'Nigeria' },
  { selector: '.clock_malay', zone: 'Asia/Kuala_Lumpur', label: 'Malaysia' },
  { selector: '.clock_uk', zone: 'Europe/London', label: 'UK' }
];

function updateClock(config) {
  const clockDiv = document.querySelector(config.selector);
  if (!clockDiv) return;
  
  // Get current time in the specified timezone
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: config.zone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });
  
  const now = new Date();
  const timeString = formatter.format(now);
  
  // Split time into components and update spans
  const [hh, mm, ss] = timeString.split(':');
  const hrsSpan = clockDiv.querySelector('#hrs');
  const minsSpan = clockDiv.querySelector('#mins');
  const secsSpan = clockDiv.querySelector('#secs');
  
  if (hrsSpan) hrsSpan.textContent = hh;
  if (minsSpan) minsSpan.textContent = mm;
  if (secsSpan) secsSpan.textContent = ss;
}

function startClocks() {
  function tick() {
    clockConfigs.forEach(config => updateClock(config));
  }
  
  // Initial tick
  tick();
  
  // Set up interval (idempotent)
  if (!window.__clocksInterval) {
    window.__clocksInterval = setInterval(tick, 1000);
  }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startClocks);
} else {
  startClocks();
}
