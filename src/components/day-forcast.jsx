import {ConditionIcon, Icon} from "./icon.jsx";
import {hourLabel, measurement, temperature} from "../utilts/helper.js";

export const DayForcast = ({hours}) => {
    return (
        <>
            <section className="hourly-forecast" aria-labelledby="forecast-heading">
                <div className="section-heading">
                    <div><p className="eyebrow">A little further ahead</p><h2 id="forecast-heading">The rest of your
                        day</h2></div>
                    <span>Hourly forecast · Local time</span></div>
                <div className="hourly-scroll" tabIndex={0} role="region"
                     aria-label="Hourly weather forecast, scroll for more hours">
                    <ol className="hourly-list">
                        {hours.map(hour => <li className="hour-card" key={hour.time_epoch ?? hour.time}>
                            <time dateTime={hour.time?.replace(' ', 'T')}>{hourLabel(hour.time)}</time>
                            <ConditionIcon condition={hour.condition} className="hour-condition-icon"/>
                            <span className="hour-temperature">{temperature(hour.temp_c)}</span>
                            <span className="rain-chance"
                                  aria-label={`${hour.chance_of_rain ?? 'Unavailable'} percent chance of rain`}>
                                <Icon name="drop"/>
                                {measurement(hour.chance_of_rain, '%')}
                            </span>
                        </li>)}
                    </ol>
                </div>
                <p className="forecast-note"><Icon name="drop"/> Percentages show the chance of rain.</p>
            </section>
        </>
    )
}
