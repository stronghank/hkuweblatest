import { useState, useEffect } from "react";

export function useLocalStorage<T>(
    key: string,
    initialValue: T
): [T, (value: T | ((val: T) => T)) => void] {
    // 获取初始值
    const readValue = (): T => {
        try {
            if (typeof window === "undefined") {
                return initialValue;
            }

            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            console.warn(`Error reading localStorage key "${key}":`, error);
            return initialValue;
        }
    };

    const [storedValue, setStoredValue] = useState<T>(readValue);

    // 返回一个包装版的 useState setter 函数，也将值保存到 localStorage
    const setValue = (value: T | ((val: T) => T)) => {
        try {
            // 允许值是一个函数，比如 setCount(c => c + 1)
            const valueToStore =
                value instanceof Function ? value(storedValue) : value;

            // 保存 state
            setStoredValue(valueToStore);

            // 保存到 localStorage
            if (typeof window !== "undefined") {
                window.localStorage.setItem(key, JSON.stringify(valueToStore));
            }
        } catch (error) {
            console.warn(`Error setting localStorage key "${key}":`, error);
        }
    };

    useEffect(() => {
        const savedValue = readValue();
        setStoredValue(savedValue);
    }, [key]); // 当 key 改变时重新读取存储

    return [storedValue, setValue];
}
