// Never interpolate a respawn through the entire emitter, or the last recorded
// frame back to the first: both create artificial fast falling/rising streaks.
export function interpolateParticles(destination, values, width, a, b, f, maxStep) {
  const aa = a * width, bb = b * width, limit = maxStep * maxStep;
  for (let i = 0; i < width; i += 3) {
    const dx = values[bb + i] - values[aa + i], dy = values[bb + i + 1] - values[aa + i + 1], dz = values[bb + i + 2] - values[aa + i + 2];
    const blend = b === 0 || dx * dx + dy * dy + dz * dz > limit ? 0 : f;
    destination[i] = values[aa + i] + dx * blend;
    destination[i + 1] = values[aa + i + 1] + dy * blend;
    destination[i + 2] = values[aa + i + 2] + dz * blend;
  }
}

export function particleStepLimit(values, width, frames) {
  const distances = [];
  const stride = Math.max(3, Math.floor(width / 300) * 3);
  for (let frame = 0; frame < frames - 1; frame += 4) {
    for (let i = 0; i < width; i += stride) {
      const a = frame * width + i, b = a + width;
      distances.push(Math.hypot(values[b] - values[a], values[b + 1] - values[a + 1], values[b + 2] - values[a + 2]));
    }
  }
  distances.sort((a, b) => a - b);
  return Math.max(.05, (distances[Math.floor(distances.length * .75)] || 0) * 4);
}