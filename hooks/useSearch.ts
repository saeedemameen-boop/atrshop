"use client";

import { useState, useEffect } from "react";
import { client, searchQuery } from "@/lib/sanity";

export function useSearch(term: string) {
    const [results, setResults] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!term || term.length < 2) {
            setResults([]);
            return;
        }

        const fetchResults = async () => {
            setLoading(true);
            try {
                const data = await client.fetch(searchQuery, { term: `*${term}*` });
                setResults(data);
            } catch (error) {
                console.error("Search error:", error);
            } finally {
                setLoading(false);
            }
        };

        const debounce = setTimeout(fetchResults, 500);
        return () => clearTimeout(debounce);
    }, [term]);

    return { results, loading };
}
