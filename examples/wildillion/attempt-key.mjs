const newYorkCalendar = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/New_York',
  calendar: 'iso8601',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

export function rankedAttemptKey(mode, timestamp, { practice = false } = {}) {
  if (practice) return null;

  const parts = newYorkCalendar.formatToParts(new Date(timestamp));
  const year = parts.find(part => part.type === 'year').value;
  const month = parts.find(part => part.type === 'month').value;
  const day = parts.find(part => part.type === 'day').value;
  return `${year}-${month}-${day}/${mode}`;
}
