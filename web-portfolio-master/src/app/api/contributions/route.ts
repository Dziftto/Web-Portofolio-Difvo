import { NextResponse } from "next/server";

export const revalidate = 3600; // Cache for 1 hour

interface GitHubContributionItem {
  date: string;
  count: number;
  level: number;
}

interface GitHubApiResponse {
  total?: Record<string, number>;
  contributions?: GitHubContributionItem[];
}

const GITHUB_LOGIN = "difvoerza";

async function fetchWithTimeout(
  url: string,
  options: RequestInit = {},
  timeoutMs = 3000
): Promise<Response | null> {
  try {
    return await fetch(url, {
      ...options,
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch {
    return null;
  }
}

export async function GET() {
  const currentYear = new Date().getFullYear().toString();
  const years = ["2026", "2025", "2024"];

  // 1. Fetch GitHub contributions for difvoerza
  const githubContributions: Record<string, number> = {};
  const githubToken = process.env.GITHUB_TOKEN;

  if (githubToken) {
    try {
      await Promise.all(
        years.map(async (year) => {
          const from = `${year}-01-01T00:00:00Z`;
          const to = `${year}-12-31T23:59:59Z`;
          const gqlQuery = {
            query: `
              query($login: String!, $from: DateTime!, $to: DateTime!) {
                user(login: $login) {
                  contributionsCollection(from: $from, to: $to) {
                    contributionCalendar {
                      weeks {
                        contributionDays {
                          date
                          contributionCount
                        }
                      }
                    }
                  }
                }
              }
            `,
            variables: { login: GITHUB_LOGIN, from, to },
          };

          const res = await fetchWithTimeout(
            "https://api.github.com/graphql",
            {
              method: "POST",
              headers: {
                Authorization: `bearer ${githubToken}`,
                "Content-Type": "application/json",
                "User-Agent": "web-portfolio",
              },
              body: JSON.stringify(gqlQuery),
              next: { revalidate: 3600 },
            },
            4000
          );

          if (res && res.ok) {
            const resJson = await res.json();
            const weeks =
              resJson?.data?.user?.contributionsCollection?.contributionCalendar
                ?.weeks || [];
            for (const week of weeks) {
              for (const day of week.contributionDays) {
                githubContributions[day.date] =
                  (githubContributions[day.date] || 0) + day.contributionCount;
              }
            }
          }
        })
      );
    } catch (e) {
      console.error("Error fetching GitHub GraphQL:", e);
    }
  }

  // Fallback to public API if githubContributions is still empty
  if (Object.keys(githubContributions).length === 0) {
    try {
      const ghRes = await fetchWithTimeout(
        `https://github-contributions-api.jogruber.de/v4/${GITHUB_LOGIN}?y=all`,
        {
          next: { revalidate: 3600 },
          headers: { "User-Agent": "web-portfolio" },
        },
        4000
      );
      if (ghRes && ghRes.ok) {
        const ghData: GitHubApiResponse = await ghRes.json();
        for (const item of ghData.contributions || []) {
          githubContributions[item.date] = item.count;
        }
      }
    } catch (error) {
      console.error("Error fetching GitHub contributions fallback:", error);
    }
  }

  // Helper to calculate contribution intensity level 0-4
  const getLevel = (count: number): number => {
    if (count <= 0) return 0;
    if (count <= 2) return 1;
    if (count <= 5) return 2;
    if (count <= 9) return 3;
    return 4;
  };

  // Ensure full 365/366 day intervals for all supported years
  const allDatesSet = new Set<string>();
  for (const year of years) {
    const yNum = parseInt(year, 10);
    const isLeap = (yNum % 4 === 0 && yNum % 100 !== 0) || yNum % 400 === 0;
    const daysInYear = isLeap ? 366 : 365;

    const startDate = new Date(Date.UTC(yNum, 0, 1));
    for (let d = 0; d < daysInYear; d++) {
      const dayDate = new Date(startDate);
      dayDate.setUTCDate(startDate.getUTCDate() + d);
      const dateStr = dayDate.toISOString().split("T")[0];
      allDatesSet.add(dateStr);
    }
  }

  Object.keys(githubContributions).forEach((d) => allDatesSet.add(d));

  const sortedDates = Array.from(allDatesSet).sort();

  const totalPerYear: Record<string, number> = {};
  for (const year of years) {
    totalPerYear[year] = 0;
  }

  const activities = sortedDates.map((date) => {
    const gh = githubContributions[date] || 0;
    const year = date.split("-")[0];
    if (totalPerYear[year] !== undefined) {
      totalPerYear[year] += gh;
    }

    return {
      date,
      count: gh,
      github: gh,
      level: getLevel(gh),
    };
  });

  return NextResponse.json({
    years,
    currentYear,
    totalPerYear,
    activities,
  });
}
