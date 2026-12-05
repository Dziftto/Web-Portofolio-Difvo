/**
 * Utility to calculate dynamic employment duration and format month-year strings.
 * Dynamically updates based on the current date for ongoing positions.
 */

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function parseMonthYear(str: string): { year: number; month: number } | null {
  if (!str) return null;

  // Format MM.YYYY (e.g. "09.2026" or "11.2024")
  if (str.includes(".")) {
    const parts = str.split(".");
    if (parts.length === 2) {
      const month = parseInt(parts[0], 10);
      const year = parseInt(parts[1], 10);
      if (!isNaN(month) && !isNaN(year)) return { year, month };
    }
  }

  // Format YYYY-MM
  if (str.includes("-")) {
    const parts = str.split("-");
    if (parts.length >= 2) {
      const year = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10);
      if (!isNaN(month) && !isNaN(year)) return { year, month };
    }
  }

  // Format YYYY (e.g. "2024")
  if (/^\d{4}$/.test(str)) {
    const year = parseInt(str, 10);
    return { year, month: 1 };
  }

  // Format "MMM YYYY" (e.g. "Sep 2026" or "Nov 2024")
  const mmmMatch = str.match(/([A-Za-z]+)\s+(\d{4})/);
  if (mmmMatch) {
    const mIdx = MONTH_NAMES.findIndex(
      (m) => m.toLowerCase() === mmmMatch[1].substring(0, 3).toLowerCase()
    );
    const year = parseInt(mmmMatch[2], 10);
    if (mIdx !== -1 && !isNaN(year)) {
      return { year, month: mIdx + 1 };
    }
  }

  return null;
}

export function formatDuration(
  startDateStr: string,
  endDateStr?: string
): string {
  const start = parseMonthYear(startDateStr);
  if (!start) return "";

  const now = new Date();
  const isOngoing = !endDateStr || endDateStr.toLowerCase() === "present";
  const end = isOngoing
    ? { year: now.getFullYear(), month: now.getMonth() + 1 }
    : parseMonthYear(endDateStr) || {
        year: now.getFullYear(),
        month: now.getMonth() + 1,
      };

  // Calculate total months inclusive
  const totalMonths =
    (end.year - start.year) * 12 + (end.month - start.month) + 1;

  if (totalMonths <= 0) return "";

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const parts: string[] = [];
  if (years > 0) {
    parts.push(`${years} ${years === 1 ? "yr" : "yrs"}`);
  }
  if (months > 0) {
    parts.push(`${months} ${months === 1 ? "mo" : "mos"}`);
  }

  return parts.join(" ");
}

export function formatPeriodWithDuration(
  startStr: string,
  endStr?: string
): {
  displayPeriod: string;
  durationText: string;
  fullLabel: string;
} {
  const start = parseMonthYear(startStr);
  const startLabel = start ? `${start.year}` : startStr;

  let endLabel = "present";
  if (endStr && endStr.toLowerCase() !== "present") {
    const end = parseMonthYear(endStr);
    endLabel = end ? `${end.year}` : endStr;
  }

  const durationText = formatDuration(startStr, endStr);
  const displayPeriod = `${startLabel} - ${endLabel}`;
  const fullLabel = durationText
    ? `${displayPeriod} · ${durationText}`
    : displayPeriod;

  return { displayPeriod, durationText, fullLabel };
}
