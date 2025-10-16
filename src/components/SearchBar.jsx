import { useState } from "react";



export default function SearchBar({onSearch}) {
    const[city, setCity] = useState("");

    function submitHandler(e){
        e.preventDefault();
        if(city.trim() === "") return;
        onSearch(city);
        setCity("");
    }

    return (
        <form onSubmit={submitHandler} className="mb-4">
            <input 
                type="text"     
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Enter city name"
                className="border p-2 rounded w-2/3"
            />
            <button type="submit" className="bg-blue-500 text-white p-2 rounded ml-2">
                Search
            </button>
        </form>
    )
}