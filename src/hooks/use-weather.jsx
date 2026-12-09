import {useFetch} from "./use-fetch.jsx";
import {useState} from "react";


export function useWeather() {

    const [location, setlocation] = useState("London");

    const {data , status} = useFetch("https://api.weatherapi.com/v1/forecast.json?key=88dc256cdde24dc7bcc182547260912" , {
        q : location
    })




    return {data , status , location , setlocation };

}