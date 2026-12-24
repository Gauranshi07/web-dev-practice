import React from 'react'
import SearchBox from './SearchBox'
import InfoBox from './InfoBox'
import {useState} from 'react'

const WeatherApp = () => {
  const [weatherInfo,setWeatherInfo] = useState({
    city: "Delhi",
    description: "clear sky",
    feelsLike: 23.54,
    humidity: 57,
    pressure: 1016,
    tempMax: 23.63,
    tempMin: 23.63,
    temperature: 23.63
  })

  function changeWeather(newInfo){
    setWeatherInfo(newInfo)
  }
  return (
    <div>
        <h1>Weather App</h1>
        <SearchBox changeWeather={changeWeather} />
        <InfoBox info={weatherInfo}/>
    </div>
  )
}

export default WeatherApp