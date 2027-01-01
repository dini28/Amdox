import { useState, useEffect } from 'react';

const read = (key, fallback) => {
    try {
        const stored = localStorage.getItem(key);
        return stored === null ? fallback : JSON.parse(stored);
    } catch {
        return fallback;
    }
};

// useState that survives a page refresh. The key must not change while mounted.
export function useStoredState(key, initialValue) {
    const [value, setValue] = useState(() => read(key, initialValue));

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error(`Could not save "${key}"`, error);
        }
    }, [key, value]);

    return [value, setValue];
}
