const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const UNIT_MS = { minute: MINUTE, hour: HOUR, day: 24 * HOUR, week: 7 * 24 * HOUR, month: 30 * 24 * HOUR };

const plural = (count, unit) => `${count} ${unit}${count === 1 ? '' : 's'} ago`;

// Timestamp -> "5 minutes ago"
export const timeAgo = (timestamp) => {
    const age = Date.now() - timestamp;
    if (age < MINUTE) return 'Just now';
    if (age < HOUR) return plural(Math.floor(age / MINUTE), 'minute');
    if (age < UNIT_MS.day) return plural(Math.floor(age / HOUR), 'hour');
    return plural(Math.floor(age / UNIT_MS.day), 'day');
};

// "2 days ago" -> age in milliseconds
export const parseAge = (text = '') => {
    const match = text.match(/(\d+)\s*(minute|hour|day|week|month)/i);
    return match ? Number(match[1]) * UNIT_MS[match[2].toLowerCase()] : 0;
};
