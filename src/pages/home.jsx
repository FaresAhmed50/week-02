import {Suspense} from "react";

export const Home = ({weatherData, status, location}) => {
    return (
        <>
            <Suspense fallback={<p>Loading weather data...</p>}>
                <WeatherDisplay weatherData={weatherData} status={status} location={location}/>
            </Suspense>
        </>
    )
}

import {WeatherDisplay} from "../components/weather-display.jsx";
