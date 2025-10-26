"use client";
import {useState} from "react";
type SearchBarProps={
    onSearch:(city:string)=>void;
};
const SearchBar=({onSearch}:SearchBarProps)=>{
    const [city,setCity]=useState("");
    const handleSubmit=(e: React.FormEvent)=>{
        e.preventDefault();
        console.log("Searching for city:", city);
        onSearch(city);
        
    };

    return(
        <form onSubmit={handleSubmit}   className="flex ">
            
            <input
            type="text"
            value={city}
            onChange={(e)=>setCity(e.target.value)}
            placeholder="Enter city name"
            className="flex-1 p-2 border border-gray-600 rounded-l-md focus:outline-none focus:ring-1 focus:ring-blue-600 mt-4"
            />
            <button
            type="submit"
            className="bg-blue-500 text-white p-2 rounded-r-md hover:bg-blue-800 focus:outline-none focus:ring-1 focus:ring-blue-600 mt-4"
            >
            Search
            </button>
        </form>
    );
};
export default SearchBar;