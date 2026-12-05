"use client";

import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Globe,
  Linkedin,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { toast } from "sonner";

import { HexagonLogo } from "./hexagon-logo";

interface ProfileCardProps {
  onGetStarted?: () => void;
}

export function ProfileCard({ onGetStarted }: ProfileCardProps) {
  const [copied, setCopied] = useState(false);
  const email = "difvoerza@gmail.com";

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(email);
    setCopied(true);
    toast.success("Email copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const socials = [
    {
      name: "GitHub",
      href: "https://github.com/difvoerza",
      icon: Github,
    },
    {
      name: "LinkedIn",
      href: "https://linkedin.com/in/difvoerza",
      icon: Linkedin,
    },
    {
      name: "Website",
      href: "https://github.com/difvoerza",
      icon: Globe,
    },
  ];

  return (
    <div className="group relative mx-auto w-full max-w-[340px] sm:max-w-[370px]">
      {/* Ambient card back-glow */}
      <div className="pointer-events-none absolute -inset-1 rounded-[32px] bg-gradient-to-br from-orange-500/20 via-zinc-800/10 to-transparent opacity-40 blur-xl transition-opacity duration-500 group-hover:opacity-100 dark:opacity-60" />

      {/* Main Glass Card Container */}
      <div className="relative flex flex-col gap-4 rounded-[30px] border border-zinc-200 bg-white/90 p-5 shadow-2xl backdrop-blur-2xl transition-colors duration-300 dark:border-white/15 dark:bg-[#111113]/90">
        {/* Top Header of Card */}
        <div className="flex items-center justify-between gap-2">
          <HexagonLogo size={24} />

          {/* Availability pill badge */}
          <div className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium tracking-tight text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
            <span className="text-[11px]">Available for projects</span>
          </div>
        </div>

        {/* Portrait container */}
        <div className="relative aspect-[4/4.5] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 transition-colors duration-300 group-hover:border-orange-500/40 dark:border-white/10 dark:bg-zinc-950">
          <Image
            src="/me.jpeg"
            alt="Difvo Erza Guritno"
            fill
            className="transform object-cover object-center brightness-[0.98] contrast-105 filter transition-transform duration-700 group-hover:scale-105 dark:brightness-[0.95]"
            priority
          />
          {/* Subtle vignette */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        </div>

        {/* Email & Location */}
        <div className="space-y-1 text-center">
          <h3 className="text-sm font-semibold tracking-tight text-zinc-950 sm:text-base dark:text-white">
            Difvo Erza Guritno
          </h3>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="group/email inline-flex cursor-pointer items-center justify-center gap-1.5 text-xs font-normal tracking-tight text-zinc-600 transition-colors hover:text-zinc-950 sm:text-sm dark:text-zinc-300 dark:hover:text-white"
            title="Click to copy email"
          >
            <span>{email}</span>
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-zinc-400 transition-colors group-hover/email:text-zinc-950 dark:group-hover/email:text-white" />
            )}
          </button>
          <p className="text-[11px] font-normal text-zinc-500 dark:text-zinc-400">
            Based in Surabaya, Indonesia
          </p>
        </div>

        {/* Social Icons Row */}
        <div className="flex items-center justify-center gap-2 pt-0.5">
          {socials.map((soc) => {
            const Icon = soc.icon;
            return (
              <Link
                key={soc.name}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Difvo's ${soc.name}`}
                className="group/icon flex size-8 transform items-center justify-center rounded-full border border-zinc-200 bg-zinc-100 text-zinc-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-zinc-950 hover:text-white dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:bg-white dark:hover:text-zinc-950"
              >
                <Icon className="h-3.5 w-3.5" />
              </Link>
            );
          })}
        </div>

        {/* Bottom CTA Button inside card */}
        <button
          type="button"
          onClick={() => {
            if (onGetStarted) {
              onGetStarted();
            } else {
              window.location.href = `mailto:${email}?subject=Internship%20%2F%20Project%20Inquiry`;
            }
          }}
          className="group/btn mt-1 flex w-full cursor-pointer items-center justify-between rounded-full border border-zinc-800 bg-zinc-950 px-4 py-2.5 text-white shadow-xl transition-all duration-300 hover:border-zinc-700 hover:bg-zinc-900 dark:border-white/15 dark:bg-black/80 dark:hover:border-white/30 dark:hover:bg-black"
        >
          <span className="pl-2 text-xs font-normal sm:text-sm">
            Get Started
          </span>
          <span className="flex size-7 items-center justify-center rounded-full bg-white text-zinc-950 shadow-md transition-transform group-hover/btn:scale-105">
            <ArrowUpRight className="h-3.5 w-3.5 transform transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </span>
        </button>
      </div>
    </div>
  );
}
