// A package that parses text it was given.
export const isInvalid = (text) => Number.isNaN(new Date(text).getTime());

// Every operator but `+` and equality reads a date's number. By its text, "Fri Dec 25" comes before "Wed Jan 01".
export function compared() {
  const days = ["2020-01-01", "2026-12-01", "2026-12-20", "2026-12-25", "2027-01-01"].map((day) => new Date(day + "T10:00:00Z"));
  const now = days[3];
  const box = { valueOf: () => now.getTime() };
  return {
    before: days.map((day) => day < now), until: days.map((day) => day <= now), after: days.map((day) => day > now), since: days.map((day) => day >= now),
    apart: days.map((day) => now - day), passed: days.map((day) => now.getTime() - day > 0), number: days.map((day) => day < now.getTime()), text: [now < "2027", now > "x"],
    sorted: [...days].sort((a, b) => b - a).map((day) => day.toISOString()), other: [now * 1, now / 2, now % 7, now ** 1, now | 0, now & 255, now >>> 1, -now, +now],
    boxed: [days[0] < box, box - days[0], box > now], invalid: [new Date(NaN) < now, new Date(NaN) - now, now >= new Date(NaN)],
    equal: [now == now, now == String(now), now != new Date(now), now === now, now == now.getTime()], joined: (now + "").length === String(now).length, added: typeof (now + 1),
  };
}
