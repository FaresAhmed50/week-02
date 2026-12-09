import {useEffect, useState} from "react";


export function useFetch(url , params = {}) {

    const [data, setData] = useState(null);
    const [status, setStatus] = useState('idle');


    let fullUrl = "";
    if (url) {
        const urlObj = new URL(url);
        Object.entries(params).forEach(([key, value]) => {
            if (value != null && value !== "") {
                urlObj.searchParams.set(key, value);
            }
        });
        fullUrl = urlObj.toString();
    }


    useEffect(() => {

        if (!fullUrl) return;

        const controller = new AbortController();

        setStatus('loading');


        fetch(fullUrl, { signal: controller.signal })
            .then((res) => res.json())
            .then((date) => {
                setData(date)
                setStatus('success');
            })
            .catch((err) => {
                if (err.name === 'AbortError') return;
                setStatus('error');
            })

        return () => controller.abort();

    }, [fullUrl]);



    return {data, status};
}