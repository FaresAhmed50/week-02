import './App.css'
import {useWeather} from "./hooks/use-weather.jsx";
import {SearchInput} from "./components/search-input.jsx";
import {Home} from "./pages/home.jsx";
import {Suspense} from "react";

function App() {

  const {data , status  , location , setlocation} = useWeather();

  console.log(data);
  console.log(status);
  console.log(location)




  return (
    <div className="weather-app">
      <header className="app-header">
        <div className="brand" aria-label="Daylight weather">
          <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <circle cx="16" cy="16" r="6" fill="currentColor" />
            <path d="M16 2v4m0 20v4M2 16h4m20 0h4M6.1 6.1l2.8 2.8m14.2 14.2 2.8 2.8M6.1 25.9l2.8-2.8M23.1 8.9l2.8-2.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          daylight<span className="brand-dot">.</span>
        </div>
        <span className="header-caption">A little clarity for your day.</span>
        <span className="header-label">Your daily weather</span>
      </header>

      <main id="main-content">
        <section className="page-intro" aria-labelledby="page-title">
          <div>
            <p className="eyebrow">A look outside</p>
            <h1 id="page-title">Every day starts here.</h1>
            <p className="intro-description">Find out what the sky has in store, wherever you are.</p>
          </div>
          <SearchInput setlocation={setlocation} />
        </section>

        <Home weatherData={data} status={status} location={location} />
      </main>

      <footer className="app-footer">
        <span>A weather check. A better-planned day.</span>
        <span>Weather data by <a href="https://www.weatherapi.com/" target="_blank" rel="noreferrer">WeatherAPI.com</a></span>
      </footer>
    </div>
  )
}

export default App
