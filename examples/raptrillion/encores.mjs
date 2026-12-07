export function scoreEncores(lineup, collaborations) {
  const booked = new Set(lineup);
  const eligible = collaborations.filter(([left, right]) =>
    left !== right && booked.has(left) && booked.has(right),
  );

  for (const duo of eligible) {
    const second = eligible.find(pair => pair.every(artist => !duo.includes(artist)));
    if (second) return { duos: [duo, second], points: 40 };
  }

  const duos = eligible.slice(0, 1);
  return { duos, points: duos.length * 20 };
}
