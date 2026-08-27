export type TimeParts = {
  hours: string;
  minutes: string;
  seconds: string;
};

function partsToMap(parts: Intl.DateTimeFormatPart[]) {
  const map = new Map<string, string>();
  for (const part of parts) map.set(part.type, part.value);
  return map;
}

export function getTimeParts(date: Date, timeZone: string): TimeParts {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hourCycle: "h23",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const map = partsToMap(formatter.formatToParts(date));
  return {
    hours: map.get("hour") ?? "00",
    minutes: map.get("minute") ?? "00",
    seconds: map.get("second") ?? "00",
  };
}

export function getDateLabel(date: Date, timeZone: string): string {
  const formatter = new Intl.DateTimeFormat("vi-VN", {
    timeZone,
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
  const label = formatter.format(date);
  return label.charAt(0).toLocaleUpperCase("vi-VN") + label.slice(1);
}
