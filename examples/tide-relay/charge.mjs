const stationCount = 3;
const routeCost = new Map([['standard', 2], ['precision', 1]]);

export function connectStation(round, station, route) {
  if (!Number.isInteger(station) || station < 1 || station > stationCount) {
    throw new RangeError('Unknown station');
  }
  if (!routeCost.has(route)) throw new RangeError('Unknown route');

  const cost = routeCost.get(route);
  if (round.linked.includes(station) || round.charge < cost) return round;

  const linked = [...round.linked, station];
  const charge = round.charge - cost;
  const status = linked.length === stationCount ? 'won' : charge > 0 ? 'playing' : 'out-of-charge';
  return { linked, charge, status };
}
