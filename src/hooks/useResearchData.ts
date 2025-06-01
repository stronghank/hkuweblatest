import { ResearchData } from "@/types/collection";
import { useCallback, useEffect, useState } from "react";

export default function useResearchData() {
    const [data, setData] = useState<ResearchData[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchData = useCallback(async () => {
        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_SUB_PATH}/api/collection`
            );

            if (!response.ok) {
                setIsLoaded(true);
                throw new Error("Network response was not ok");
            }

            const result = await response.json();
            setData(result);
            setIsLoaded(true);
        } catch (err: any) {
            setError(err.message);
            setIsLoaded(true);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    return { data, isLoaded, error, fetchData };
}
