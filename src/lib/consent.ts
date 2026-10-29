export type Consent = "granted" | "denied" | null;

const STORAGE_KEY = "solotofs-consent";
const CHANGE_EVENT = "solotofs-consent-change";
const OPEN_EVENT = "solotofs-consent-open";

export function readConsent(): Consent {
    try {
        const value = window.localStorage.getItem(STORAGE_KEY);
        return value === "granted" || value === "denied" ? value : null;
    } catch {
        return null;
    }
}

export function saveConsent(value: "granted" | "denied") {
    try {
        window.localStorage.setItem(STORAGE_KEY, value);
    } catch {}
    window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: value }));
}

export function onConsentChange(callback: (value: Consent) => void) {
    const handle = (e: Event) => callback((e as CustomEvent<Consent>).detail);
    window.addEventListener(CHANGE_EVENT, handle);
    return () => window.removeEventListener(CHANGE_EVENT, handle);
}

export function openConsentSettings() {
    window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onConsentOpen(callback: () => void) {
    window.addEventListener(OPEN_EVENT, callback);
    return () => window.removeEventListener(OPEN_EVENT, callback);
}
