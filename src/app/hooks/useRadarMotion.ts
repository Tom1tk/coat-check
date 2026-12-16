import { useState } from 'react';

const KEY = 'radarAnimate';

// On unless turned off in settings. The OS reduce-motion setting is not
// consulted: kiosk power savers switch it on, which froze the radar.
function storedAnimate(): boolean {
    if (typeof window === 'undefined') return true;
    try {
        return localStorage.getItem(KEY) !== 'off';
    } catch {
        return true; // storage unavailable (private mode)
    }
}

// Whether the radar loops through its frames, persisted to localStorage.
// `?radar=still` pins it off and isn't saved.
export function useRadarMotion(pinnedStill: boolean): { animate: boolean; setAnimate: (on: boolean) => void } {
    const [stored, setStored] = useState(storedAnimate);
    const setAnimate = (on: boolean) => {
        setStored(on);
        try {
            localStorage.setItem(KEY, on ? 'on' : 'off');
        } catch (err) {
            console.warn('Could not save the rain animation setting:', err);
        }
    };
    return { animate: !pinnedStill && stored, setAnimate };
}
