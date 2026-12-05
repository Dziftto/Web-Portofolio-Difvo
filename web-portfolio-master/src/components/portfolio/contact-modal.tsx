"use client";

import { Check, Command, Copy, Mail, Send, Sparkles, X } from "lucide-react";
import React, { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { toast } from "sonner";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const emptySubscribe = () => () => {};

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const email = "difvoerza@gmail.com";

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!mounted || !isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    toast.success("Email copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(
      subject || "Project Inquiry"
    )}&body=${encodeURIComponent(message)}`;
    window.location.href = mailtoUrl;
    toast.success("Opening your email client...");
    onClose();
  };

  const modalContent = (
    <div
      className="fixed inset-0 z-[999] flex animate-fade-in items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg border border-zinc-300 bg-white shadow-2xl transition-colors dark:border-zinc-700 dark:bg-zinc-950"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Architectural Crosshairs */}
        <span className="absolute -top-2 -left-2 font-mono text-xs text-zinc-400 select-none dark:text-zinc-600">
          +
        </span>
        <span className="absolute -top-2 -right-2 font-mono text-xs text-zinc-400 select-none dark:text-zinc-600">
          +
        </span>
        <span className="absolute -bottom-2 -left-2 font-mono text-xs text-zinc-400 select-none dark:text-zinc-600">
          +
        </span>
        <span className="absolute -right-2 -bottom-2 font-mono text-xs text-zinc-400 select-none dark:text-zinc-600">
          +
        </span>

        {/* Top Header Bar */}
        <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-100 px-5 py-3 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#FF5500]">
              CONTACT.INIT {"//"}
            </span>
            <span className="font-semibold text-zinc-800 uppercase dark:text-zinc-200">
              DIRECT CHANNEL
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex cursor-pointer items-center gap-1.5 border border-zinc-300 bg-white px-2.5 py-1 font-mono text-[11px] text-zinc-700 transition-colors hover:border-zinc-950 hover:bg-zinc-950 hover:text-white dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:border-white dark:hover:bg-white dark:hover:text-zinc-950"
            aria-label="Close modal"
          >
            <Command className="h-3 w-3 opacity-70" />
            <span>ESC</span>
            <X className="h-3 w-3" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="space-y-5 p-6 sm:p-7">
          {/* Modal Header */}
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 border border-orange-500/30 bg-orange-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#FF5500]">
              <Sparkles className="h-3 w-3" />
              <span>Let&apos;s Collaborate</span>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-zinc-950 sm:text-2xl dark:text-white">
              Get in Touch with Difvo
            </h2>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              Send a direct message or email regarding internship opportunities or project collaborations.
            </p>
          </div>

          {/* Email Copy Card */}
          <div className="flex items-center justify-between gap-2.5 border border-zinc-300 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-900/60">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="flex size-8 shrink-0 items-center justify-center border border-[#FF5500]/40 bg-[#FF5500]/10 text-[#FF5500]">
                <Mail className="h-4 w-4" />
              </div>
              <div className="truncate">
                <p className="font-mono text-[10px] text-zinc-500 uppercase dark:text-zinc-400">
                  Direct Email
                </p>
                <p className="truncate font-mono text-xs font-semibold text-zinc-900 dark:text-white">
                  {email}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="flex shrink-0 cursor-pointer items-center gap-1 border border-zinc-300 bg-white px-3 py-1 font-mono text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-950 hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:border-white dark:hover:bg-zinc-700 dark:hover:text-white"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-emerald-500 dark:text-emerald-400" />
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                    Copied
                  </span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Quick Email Form */}
          <form onSubmit={handleSendEmail} className="space-y-4">
            <div>
              <label
                htmlFor="subject"
                className="mb-1.5 block font-mono text-[11px] font-semibold text-zinc-700 uppercase dark:text-zinc-300"
              >
                Subject
              </label>
              <input
                id="subject"
                type="text"
                required
                placeholder="e.g. UI/UX or Front-End Internship Opportunity"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 font-mono text-xs text-zinc-900 transition-colors placeholder:font-sans placeholder:text-zinc-400 focus:border-[#FF5500] focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:placeholder:text-zinc-600"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-1.5 block font-mono text-[11px] font-semibold text-zinc-700 uppercase dark:text-zinc-300"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={3}
                required
                placeholder="Share details about the internship, project, or collaboration..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full resize-none border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 font-mono text-xs text-zinc-900 transition-colors placeholder:font-sans placeholder:text-zinc-400 focus:border-[#FF5500] focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:placeholder:text-zinc-600"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer border border-transparent px-3 py-2 font-mono text-xs font-semibold text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex cursor-pointer items-center gap-2 border border-[#FF5500] bg-[#FF5500] px-5 py-2.5 font-mono text-xs font-bold text-white shadow-lg shadow-orange-500/20 transition-all hover:bg-[#ff661a]"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Send Message</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
