export type TimezoneOption = {
  id: string;
  label: string;
  timeZone: string;
  flag: string;
};

export const TIMEZONES: TimezoneOption[] = [
  { id: "vn", label: "Việt Nam", timeZone: "Asia/Ho_Chi_Minh", flag: "🇻🇳" },
  { id: "us", label: "Mỹ (New York)", timeZone: "America/New_York", flag: "🇺🇸" },
  { id: "gb", label: "Anh (London)", timeZone: "Europe/London", flag: "🇬🇧" },
  { id: "jp", label: "Nhật Bản (Tokyo)", timeZone: "Asia/Tokyo", flag: "🇯🇵" },
  { id: "au", label: "Úc (Sydney)", timeZone: "Australia/Sydney", flag: "🇦🇺" },
];
