import { profile } from "../data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-xs text-dim md:flex-row md:items-center md:justify-between md:px-8">
        <p>© {new Date().getFullYear()} {profile.name}. Built with React, TypeScript and Tailwind.</p>
        <p className="font-mono">Press <kbd className="rounded border border-line px-1">Ctrl K</kbd> anywhere to open the terminal.</p>
      </div>
    </footer>
  );
}
