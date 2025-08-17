"use client";
import { ModeToggle } from "@/components/mode-toggle";

export default function Navbar() {
  return (
    <header className="w-full border-b border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
      <div className="max-w-4xl mx-auto flex items-center justify-between px-4 py-3">
        <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">
          AI Meeting Summarizer
        </h1>
        <ModeToggle />
      </div>
    </header>
  );
}
