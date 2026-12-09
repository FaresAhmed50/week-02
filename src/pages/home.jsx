import {WeatherDisplay} from "../components/weather-display.jsx";


export const Home = ({weatherData, status, location}) => {
    return (
        <>
            <WeatherDisplay weatherData={weatherData} status={status} location={location}/>
        </>
    )
}
