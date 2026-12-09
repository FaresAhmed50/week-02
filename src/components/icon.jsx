
const iconPaths = {
    pin: <><path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    wind: <><path d="M3 8h12a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h6a3 3 0 1 1-3 3" /></>,
    drop: <path d="M12 3S5 10 5 15a7 7 0 0 0 14 0c0-5-7-12-7-12Z" />,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></>,
    eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>,
    sunrise: <><path d="M3 17h18M5 21h14M7 17a5 5 0 0 1 10 0M12 3v6m-3-3 3-3 3 3M3 11l2 2m14 0 2-2" /></>,
    sunset: <><path d="M3 17h18M5 21h14M7 17a5 5 0 0 1 10 0M12 3v6m-3-3 3 3 3-3M3 11l2 2m14 0 2-2" /></>,
    cloud: <path d="M6 19a5 5 0 0 1-1-9.9A7 7 0 0 1 18.8 8 5.5 5.5 0 0 1 18.5 19H6Z" />,
};



export function Icon({name, className = ''}) {
    return <svg className={`weather-icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{iconPaths[name]}</svg>;
}

export function ConditionIcon({condition, className = ''}) {
    if (!condition?.icon) return <Icon name="cloud" className={className} />;

    return <img className={className} src={condition.icon.startsWith('//') ? `https:${condition.icon}` : condition.icon} alt={condition.text || 'Weather conditions'} />;
}
