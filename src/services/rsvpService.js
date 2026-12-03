const STORAGE_KEY = 'royal_gateway_rsvp_responses_v1';
const MAX_STORED_ITEMS = 50;
const MAX_NAME_LENGTH = 100;
const MAX_BLESSING_LENGTH = 500;

function stripControlChars(input) {
  let out = '';
  for (let i = 0; i < input.length; i += 1) {
    const code = input.charCodeAt(i);
    if (code === 9 || code === 10 || code === 13 || (code >= 32 && code !== 127)) {
      out += input[i];
    }
  }
  return out;
}

function sanitizeText(value, maxLength) {
  return stripControlChars(String(value ?? ''))
    .trim()
    .slice(0, maxLength);
}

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
    if (!raw || raw.length > 100_000) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .slice(0, MAX_STORED_ITEMS)
      .filter(
        (item) =>
          item &&
          typeof item === 'object' &&
          !Array.isArray(item) &&
          typeof item.id === 'string' &&
          item.id.length > 0 &&
          item.id.length <= 64 &&
          typeof item.guestName === 'string' &&
          (item.attendance === 'accept' || item.attendance === 'decline'),
      )
      .map((item) => ({
        id: sanitizeText(item.id, 64),
        guestName: sanitizeText(item.guestName, MAX_NAME_LENGTH),
        attendance: item.attendance === 'accept' ? 'accept' : 'decline',
        guestCount:
          item.attendance === 'accept'
            ? Math.min(20, Math.max(1, Number(item.guestCount) || 1))
            : 0,
        events:
          item.attendance === 'accept' && Array.isArray(item.events)
            ? item.events
                .filter((ev) => typeof ev === 'string')
                .slice(0, 10)
                .map((ev) => sanitizeText(ev, 80))
            : [],
        blessing:
          typeof item.blessing === 'string'
            ? sanitizeText(item.blessing, MAX_BLESSING_LENGTH)
            : '',
        consentToDisplay: Boolean(item.consentToDisplay),
        createdAt:
          typeof item.createdAt === 'string' && !Number.isNaN(Date.parse(item.createdAt))
            ? item.createdAt
            : new Date().toISOString(),
      }));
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
  const trimmedName = sanitizeText(guestName, MAX_NAME_LENGTH);
  const trimmedBlessing = sanitizeText(blessing, MAX_BLESSING_LENGTH);
  const isAccept = attendance === 'accept';

  const record = {
    id: generateId(),
    guestName: trimmedName,
    attendance: isAccept ? 'accept' : 'decline',
    guestCount: isAccept ? Math.min(20, Math.max(1, Number(guestCount) || 1)) : 0,
    events:
      isAccept && Array.isArray(events)
        ? events
            .filter((ev) => typeof ev === 'string')
            .slice(0, 10)
            .map((ev) => sanitizeText(ev, 80))
        : [],
    blessing: trimmedBlessing,
    consentToDisplay: isAccept ? true : Boolean(consentToDisplay),
    createdAt: new Date().toISOString(),
  };

  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const existing = getStoredResponses();
      const updated = [record, ...existing].slice(0, MAX_STORED_ITEMS);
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
