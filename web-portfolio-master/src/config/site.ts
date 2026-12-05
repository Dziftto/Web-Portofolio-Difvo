import { USER } from "@/features/profile/data/user";
import type { NavItem } from "@/types/nav";

export const SITE_INFO = {
  name: USER.displayName,
  url: process.env.APP_URL || "https://difvoerza.vercel.app",
  ogImage: USER.ogImage,
  description: USER.bio,
  keywords: USER.keywords,
};

export const META_THEME_COLORS = {
  light: "#ffffff",
  dark: "#09090b",
};

export const MAIN_NAV: NavItem[] = [
  {
    title: "Portfolio",
    href: "/",
  },
];

export const GITHUB_USERNAME = "difvoerza";
export const SOURCE_CODE_GITHUB_REPO = "difvoerza/web-portfolio";
export const SOURCE_CODE_GITHUB_URL = "https://github.com/difvoerza";

export const UTM_PARAMS = {
  utm_source: "https://difvoerza.vercel.app",
  utm_medium: "portfolio_website",
  utm_campaign: "referral",
};
