import { GeistMono } from "geist/font/mono";
import {
  Inter as FontInter,
  Newsreader as FontSerif,
  Plus_Jakarta_Sans as FontSans,
} from "next/font/google";

export const fontSans = FontSans({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-sans",
});

export const fontInter = FontInter({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-inter",
});

export const fontSerif = FontSerif({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-serif",
  style: ["normal", "italic"],
});

export const fontMono = GeistMono;
