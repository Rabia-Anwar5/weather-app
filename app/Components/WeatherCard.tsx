"use client";
import {WeatherCardProps} from "./type";

export default function WeatherCard({ weather }: WeatherCardProps) {
  return (
    <div className="mt-6 p-6 border border-blue-400 rounded-2xl bg-blue-100 dark:bg-gray-800 shadow-md w-full max-w-md text-center">
      <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
        {weather.name}, {weather.sys.country}
      </h2>
      <p className="text-black dark:text-gray-300">
    Temperature: {weather.main.temp}°C
      </p>
      <p className="text-black dark:text-gray-300">
    Weather: {weather.weather[0].description}
      </p>
      <p className="text-black dark:text-gray-300">
    Humidity: {weather.main.humidity}%
      </p>
      <p className="text-black dark:text-gray-300">
    Wind Speed: {weather.wind.speed} m/s
      </p>
    </div>
  );
}