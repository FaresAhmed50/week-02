import {useEffect, useState} from "react";



export const SearchInput = ({setlocation}) => {

    const [search, setSearch] = useState("");

    useEffect(() => {

        const id = setTimeout(() => setlocation(search), 300);
        return () => clearTimeout(id);

    }, [search]);

    return (
        <>
            <input
                type="text"
                placeholder="Enter a location"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
        </>
    )
}
