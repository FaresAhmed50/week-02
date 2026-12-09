import {localDate, temperature} from "../utilts/helper.js";
import {ConditionIcon, Icon} from "./icon.jsx";

export const CityWeather = ({place , current , today}) => {
    return (
        <section className="current-weather" aria-labelledby="location-heading">
            <div className="current-topline">
                <span className="eyebrow"><Icon name="pin"/> Current weather</span>
                <span className="unit-label">°C</span>
            </div>

            <h2 id="location-heading">{place?.name || location || 'Your location'}</h2>
            <p className="location-region">{[place?.region, place?.country].filter(Boolean).join(', ')}</p>
            <p className="local-date">{localDate(place?.localtime)}</p>

            <div className="temperature-row">
                <p className="current-temperature"
                   aria-label={`${current.temp_c ?? 'Unavailable'} degrees Celsius`}>{temperature(current.temp_c)}</p>
                <div className="condition-art">
                    <ConditionIcon condition={current.condition} className="current-condition-icon"/>
                </div>
            </div>

            <div className="conditions-row">
                <div>
                    <p className="condition-name">{current.condition?.text || 'Current conditions'}</p>
                    <p className="feels-like">Feels like {temperature(current.feelslike_c)}</p>
                </div>

                {today?.day &&
                    <p className="temperature-range">
                        <span>↑ {temperature(today.day.maxtemp_c)}</span><span>↓ {temperature(today.day.mintemp_c)}</span>
                    </p>
                }
            </div>
            <div className="current-bottomline">
                <span className="live-dot"/>
                {current.last_updated ? `Updated at ${current.last_updated.split(' ')[1]} local time` : 'Current conditions'}
                <span className="location-timezone">Celsius</span>
            </div>
        </section>
    )
}
