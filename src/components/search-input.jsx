import {useEffect, useState} from "react";



export const SearchInput = ({setlocation}) => {

    const [search, setSearch] = useState("");

    useEffect(() => {

        const id = setTimeout(() => setlocation(search), 300);
        return () => clearTimeout(id);

    }, [search]);

    return (
        <div className="search-field">
            <label htmlFor="location-search" className="sr-only">Search for a city or location</label>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.7" />
                <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
            <input
                id="location-search"
                type="text"
                placeholder="Search a city or location…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                autoComplete="off"
            />
        </div>
    )
}
