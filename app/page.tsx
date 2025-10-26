"use client";
import { useState } from "react";
import SearchBar from "./Components/SearchBar";
import WeatherCard from "./Components/WeatherCard";
import Loader from "./Components/Loader";
import ErrorMessage from "./Components/ErrorMessage";

export default function Home() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchData(cityName: string) {
    if (!cityName) return;
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`/api/weather?city=${cityName}`);
      const data = await response.json();

      if (data.error) {
        console.error("Error fetching weather:", data.error);
        setError(data.error);
        setWeather(null);
        return;
      }

      setWeather(data);
    } catch (error) {
      console.error("Error fetching data:", error);
      setError("Failed to fetch weather data");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  }
 async function fetchDataByLocation() {
  setLoading(true);
  setError("");

  if (!navigator.geolocation) {
    setError("Geolocation is not supported by your browser");
    setLoading(false);
    return;
  }

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      try {
        const response = await fetch(
          `/api/weather?lat=${position.coords.latitude}&lon=${position.coords.longitude}`
        );
        const data = await response.json();

        if (data.error) {
          setError(data.error);
          setWeather(null);
          return;
        }

        setWeather(data);
      } catch (error) {
        console.error("Error fetching data:", error);
        setError("Failed to fetch weather data");
        setWeather(null);
      } finally {
        setLoading(false);
      }
    },
    (error) => {
      setError("Unable to retrieve your location");
      setLoading(false);
    }
  );
}

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 to-blue-300 dark:from-gray-900 dark:to-gray-700 flex flex-col items-center">
    <main className="flex flex-col items-center justify-center p-6">
      <div className="bg-blue-300 rounded-2xl w-100 flex justify-center mt-6 p-2 shadow-lg border-blue-600 border">
      <h1 className="text-6xl font-bold text-blue-900  mb-6 mt-6">
        Weather App
      </h1>
      </div>
      
      <SearchBar onSearch={fetchData} />
      <button
        onClick={fetchDataByLocation}
        className="mt-4 bg-green-600 text-white p-2 rounded-md hover:bg-green-700 "
      >
        Get Weather by Current Location
      </button>
     
    
      {error && <ErrorMessage message={error} />}
      {weather && <WeatherCard weather={weather} />}
    </main>
    </div>
  );
}