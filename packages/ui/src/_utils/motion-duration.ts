function milliseconds(value: string) {
  return (parseFloat(value) || 0) * (value.trim().endsWith("ms") ? 1 : 1000);
}

function readTracks(names: string, durations: string, delays: string, iterations = "1") {
  const times = durations.split(",").map(milliseconds);
  const offsets = delays.split(",").map(milliseconds);
  const counts = iterations.split(",");
  return names.split(",").flatMap((property, index) => {
    const name = property.trim();
    if (name === "none") return [];
    const count = Number(counts[index % counts.length]);
    const duration = times[index % times.length] * (Number.isFinite(count) ? count : 1);
    return [{ name, end: duration + offsets[index % offsets.length] }];
  });
}

function readTransitions(style: CSSStyleDeclaration) {
  return readTracks(style.transitionProperty || "all", style.transitionDuration, style.transitionDelay);
}

function longestTime(tracks: readonly { end: number }[]) {
  return Math.max(0, ...tracks.map(track => track.end));
}

export function motionCompletion(style: CSSStyleDeclaration) {
  const transitions = readTransitions(style);
  const animations = readTracks(style.animationName, style.animationDuration, style.animationDelay, style.animationIterationCount || "1");
  const duration = Math.max(longestTime(transitions), longestTime(animations));
  return {
    duration,
    endsWithTransition(property: string) {
      const track = transitions.slice().reverse().find(({ name }) => name === property || name === "all");
      return track?.end === duration;
    },
    endsWithAnimation(animation: string) {
      return animations.some(({ name, end }) => name === animation && end === duration);
    },
  };
}

export function motionDuration(style: CSSStyleDeclaration) {
  return motionCompletion(style).duration;
}
