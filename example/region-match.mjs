/**
 * Classify one fresh location fix relative to a circular guide area.
 * All distances are in metres. The caller calculates centre distance and
 * handles location permission, timestamps and any request for a better fix.
 */
export function regionMatch({ distance, accuracy, radius, campusDemo = false }) {
  if (![distance, accuracy, radius].every(Number.isFinite) ||
      distance < 0 || accuracy < 0 || radius <= 0) {
    return 'unavailable';
  }

  // The campus pack also admits an indoor fix centred in range when its
  // reported uncertainty is no wider in radius than the pack itself.
  if (campusDemo && distance <= radius && accuracy <= radius) return 'match';
  if (distance + accuracy <= radius) return 'match';
  if (distance - accuracy > radius) return 'outside';
  return 'uncertain';
}
