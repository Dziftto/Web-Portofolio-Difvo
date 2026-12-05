"use client";

import React, { useEffect, useState } from "react";

export function JakartaClock() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Jakarta",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(now);
        setTime(formatted);
      } catch {
        setTime("");
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!time) {
    return (
      <span className="font-sans text-xs font-normal text-gray-500 select-none sm:text-[11px] dark:text-zinc-400">
        Surabaya (GMT+7)
      </span>
    );
  }

  return (
    <span className="font-sans text-xs font-normal text-gray-500 tabular-nums select-none sm:text-[11px] dark:text-zinc-400">
      Surabaya, {time} (GMT+7)
    </span>
  );
}
