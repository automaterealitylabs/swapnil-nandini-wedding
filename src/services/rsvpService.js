const STORAGE_KEY = 'royal_gateway_rsvp_responses_v1';

function generateId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `rsvp-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Reads stored RSVP responses from localStorage safely.
 * Returns an array sorted newest-first; falls back to [] on malformed or unavailable storage.
 */
export function getStoredResponses() {
  if (typeof window === 'undefined' || !window.localStorage) {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) =>
        item &&
        typeof item === 'object' &&
        typeof item.id === 'string' &&
        typeof item.guestName === 'string' &&
        (item.attendance === 'accept' || item.attendance === 'decline'),
    );
  } catch {
    return [];
  }
}

/**
 * Persists a validated RSVP response to localStorage.
 * Designed as a clean service boundary so Supabase or Firebase can replace
 * localStorage later without modifying UI components.
 */
export function submitRsvpResponse({
  guestName,
  attendance,
  guestCount = 1,
  events = [],
  blessing = '',
  consentToDisplay = false,
}) {
  const trimmedName = String(guestName).trim();
  const trimmedBlessing = String(blessing).trim();
  const isAccept = attendance === 'accept';

  const record = {
    id: generateId(),
    guestName: trimmedName,
    attendance: isAccept ? 'accept' : 'decline',
    guestCount: isAccept ? Math.min(20, Math.max(1, Number(guestCount) || 1)) : 0,
    events: isAccept && Array.isArray(events) ? [...events] : [],
    blessing: trimmedBlessing,
    consentToDisplay: isAccept ? true : Boolean(consentToDisplay),
    createdAt: new Date().toISOString(),
  };

  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const existing = getStoredResponses();
      const updated = [record, ...existing];
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Storage quota or private mode error — return record so UI still updates cleanly
    }
  }

  return record;
}

/**
 * Filters responses for public display on the Wishes Wall:
 * - Requires a non-empty blessing message
 * - Declined responses are excluded unless the guest explicitly consented
 */
export function getPublicWishes(responses = []) {
  return responses.filter((item) => {
    const hasBlessing = typeof item.blessing === 'string' && item.blessing.trim().length > 0;
    if (!hasBlessing) return false;
    if (item.attendance === 'decline') {
      return Boolean(item.consentToDisplay);
    }
    return true;
  });
}
