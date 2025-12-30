import { usePointerPosition } from './usePointerPosition.js';
import { useEffect, useRef, useState } from 'react';

function useDelayedValue(value, delay) { // мой вариант
    const [returnValue, setReturnValue] = useState(value);
    const v = useRef(value);
    v.current = value;
    useEffect(() => {
        const interval = setInterval(() => setReturnValue(v.current), delay);
        return () =>  clearInterval(interval);
    }, [delay]);
    return returnValue;
}

// function useDelayedValue(value, delay) {
//     const [delayedValue, setDelayedValue] = useState(value);

//     useEffect(() => {
//         setTimeout(() => {
//             console.log('setDelayedValue');
//             setDelayedValue(value);
//         }, delay);
//     }, [value, delay]);

//     return delayedValue;
// }

export default function Canvas() {
    const pos1 = usePointerPosition();
    const pos2 = useDelayedValue(pos1, 100);
    const pos3 = useDelayedValue(pos2, 200);
    const pos4 = useDelayedValue(pos3, 300);
    const pos5 = useDelayedValue(pos3, 400);
    return (
        <>
            <Dot position={pos1} opacity={1} />
            <Dot position={pos2} opacity={0.8} />
            <Dot position={pos3} opacity={0.6} />
            <Dot position={pos4} opacity={0.4} />
            <Dot position={pos5} opacity={0.2} />
        </>
    );
}

function Dot({ position, opacity }) {
    return (
        <div
            style={{
                position: 'absolute',
                backgroundColor: 'pink',
                borderRadius: '50%',
                opacity,
                transform: `translate(${position.x}px, ${position.y}px)`,
                pointerEvents: 'none',
                left: -20,
                top: -20,
                width: 40,
                height: 40,
            }}
        />
    );
}