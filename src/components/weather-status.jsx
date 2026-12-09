import {Icon} from "./icon.jsx";

export const WeatherState = ({status, error, location}) => {
    const loading = status === 'loading';
    const failed = !loading && (status === 'error' || Boolean(error));

    return (
        <section className={`weather-state ${loading ? 'weather-state-loading' : ''}`} role={failed ? 'alert' : 'status'} aria-live="polite" aria-busy={loading}>
            <div className="state-symbol"><Icon name={failed ? 'cloud' : 'sun'} /></div>
            <p className="eyebrow">{loading ? 'Checking the skies' : failed ? 'Weather unavailable' : 'Somewhere on your mind?'}</p>
            <h2>{loading ? `A little weather update${location ? ` for ${location}` : ''}.` : failed ? 'We couldn’t find your weather.' : 'Your next day, at a glance.'}</h2>
            <p>{loading ? 'Your local conditions are on their way.' : failed ? 'Check the location above or try searching again in a moment.' : 'Search for a city or location to see its current weather.'}</p>
            {loading && <div className="loading-preview" aria-hidden="true"><span /><span /><span /></div>}
        </section>
    );
}
