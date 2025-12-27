import { useEffect } from "react";

export function useInterval(callback, delay) {

    useEffect(() => {
        console.log(
            '✅ Setting up an interval with delay ',
            delay
        );
        const id = setInterval(callback, delay);

        return () => {
            console.log(
                '❌ Clearing an interval with delay ',
                delay
            );
            clearInterval(id);
        };
    }, [delay]);
}