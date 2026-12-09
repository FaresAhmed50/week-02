
function temperature(value) {
    return typeof value === 'number' ? `${Math.round(value)}°` : '—';
}

function measurement(value, unit) {
    return value == null ? '—' : `${value}${unit}`;
}

function localDate(value) {
    if (!value) return 'Local weather';
    const date = new Date(value.replace(' ', 'T'));
    return Number.isNaN(date.getTime()) ? 'Local weather' : date.toLocaleDateString('en-US', {weekday: 'long', month: 'long', day: 'numeric'});
}

function hourLabel(value) {
    if (!value) return '—';
    const hour = Number(value.split(' ')[1]?.split(':')[0]);
    if (!Number.isFinite(hour)) return '—';
    return `${hour % 12 || 12} ${hour >= 12 ? 'PM' : 'AM'}`;
}


export {temperature, measurement, localDate, hourLabel};