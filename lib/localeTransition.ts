let localeSwitchTimestamp = 0;
const LOCALE_SWITCH_TTL_MS = 2000;

export function markLocaleTransition() {
	localeSwitchTimestamp = Date.now();
}

export function isLocaleTransitionPending(): boolean {
	if (!localeSwitchTimestamp) return false;
	return Date.now() - localeSwitchTimestamp < LOCALE_SWITCH_TTL_MS;
}

export function clearLocaleTransition() {
	localeSwitchTimestamp = 0;
}

const preservedTabs = new Map<string, string>();

export function getPreservedTab(key: string, fallback: string): string {
	return preservedTabs.get(key) ?? fallback;
}

export function setPreservedTab(key: string, value: string) {
	preservedTabs.set(key, value);
}
