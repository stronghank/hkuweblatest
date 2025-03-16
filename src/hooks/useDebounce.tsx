import { useState, useEffect } from "react";

export function useDebounce<T>(value: T, delay: number): T {
    const [debouncedValue, setDebouncedValue] = useState<T>(value);

    useEffect(() => {
        // 设置一个定时器，在指定延迟后更新 debouncedValue
        const timer = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        // 在下一次 value 改变或组件卸载时清除定时器
        return () => {
            clearTimeout(timer);
        };
    }, [value, delay]);

    return debouncedValue;
}

/*
    Usage:
    const debouncedValue = useDebounce(value, delay);

    This hook is is useful when you want to delay the execution of a function until the user stops changing the value.
 */
