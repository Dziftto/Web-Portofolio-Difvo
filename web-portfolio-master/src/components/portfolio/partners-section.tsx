import { ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export function PartnersSection() {
  const partners = [
    {
      name: "UNESA",
      full: "Universitas Negeri Surabaya",
      role: "S1 Informatics Engineering",
      logo: "/images/logo-unesa.png",
      href: "https://www.unesa.ac.id/",
    },
  ];

  return (
    <div className="mt-2 flex w-full flex-col items-center gap-2 md:items-end">
      <span className="text-[11px] font-normal tracking-wide text-zinc-500 dark:text-white/60">
        Education &amp; Affiliation
      </span>

      <div className="flex flex-wrap items-center justify-center gap-2.5 md:justify-end">
        {partners.map((partner) => (
          <Link
            key={partner.name}
            href={partner.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 rounded-full border border-zinc-300 bg-white/80 px-3.5 py-1.5 text-xs font-normal text-zinc-800 shadow-sm backdrop-blur-md transition-all hover:border-zinc-400 hover:bg-zinc-100 hover:text-zinc-950 dark:border-white/20 dark:bg-black/40 dark:text-white/90 dark:hover:border-white/40 dark:hover:bg-white/10 dark:hover:text-white"
          >
            {partner.logo && (
              <div className="relative size-3.5 shrink-0 overflow-hidden rounded-full border border-zinc-200 dark:border-white/20">
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  fill
                  className="object-cover"
                />
              </div>
            )}
            <span>{partner.name}</span>
            <ExternalLink className="h-2.5 w-2.5 text-zinc-400 transition-colors group-hover:text-zinc-950 dark:text-white/50 dark:group-hover:text-white" />
          </Link>
        ))}
      </div>
    </div>
  );
}
