export function safeJsonParse(input, fallback = null) {
  try {
    if (input == null) return fallback;
    if (typeof input === 'object') return input;
    return JSON.parse(input);
  } catch (e) {
    return fallback;
  }
}
