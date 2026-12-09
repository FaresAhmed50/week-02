import {WeatherState} from "./weather-status.jsx";
import {measurement} from "../utilts/helper.js";
import {DayForcast} from "./day-forcast.jsx";
import {CityWeather} from "./city-weather.jsx";
import {CityWeatherDetails} from "./city-weather-details.jsx";


export function WeatherDisplay({weatherData, status, location}) {

    if (!location && weatherData?.error && status !== 'loading') {
        return <WeatherState status="idle" />;
    }

    if (status === 'loading' || status === 'error' || weatherData?.error || !weatherData?.current) {
        return <WeatherState status={status} error={weatherData?.error} location={location} />;
    }

    const current = weatherData.current;

    const place = weatherData.location;

    const today = weatherData.forecast?.forecastday?.[0];

    const startOfHour = place?.localtime_epoch ? Math.floor(place.localtime_epoch / 3600) * 3600 : 0;

    const hours = (today?.hour ?? []).filter(hour => !hour.time_epoch || hour.time_epoch >= startOfHour).slice(0, 8);

    const details = [
        {icon: 'wind', label: 'Wind', value: measurement(current.wind_kph, ' km/h'), note: current.wind_dir ? `From ${current.wind_dir}` : 'Wind speed'},
        {icon: 'drop', label: 'Humidity', value: measurement(current.humidity, '%'), note: 'Moisture in the air'},
        {icon: 'sun', label: 'UV index', value: current.uv ?? '—', note: 'Ultraviolet intensity'},
        {icon: 'eye', label: 'Visibility', value: measurement(current.vis_km, ' km'), note: 'How far you can see'},
    ];

    return (
        <div className="weather-content">
            <div className="weather-overview">

                <CityWeather current={current} place={place} today={today}/>

                <CityWeatherDetails details={details} today={today}/>
            </div>

            {hours.length > 0 && <DayForcast hours={hours}/>}
        </div>
    );
}
