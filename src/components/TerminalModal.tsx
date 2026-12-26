import { useEffect, useState } from "react";
import Terminal from "./Terminal";

/** A terminal you can open from anywhere with Ctrl/Cmd + K or the ` key. */
export default function TerminalModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      const typing = el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable;
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "`" && !typing) {
        e.preventDefault();
        setOpen(true);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-terminal", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-terminal", onOpen);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full bg-term px-4 py-2.5 font-mono text-[12px] text-[#e8e4f0] shadow-[0_12px_30px_-10px_#1b1233aa] ring-1 ring-white/10 transition-transform hover:-translate-y-0.5"
        aria-label="Open terminal"
      >
        <span className="text-[#82aaff]">❯_</span>
        <span className="hidden sm:inline">terminal</span>
        <kbd className="hidden rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-[#a9a5b8] sm:inline">{isMac ? "⌘" : "Ctrl"} K</kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-start justify-center bg-[#0e0b16]/50 px-4 pt-[12vh] backdrop-blur-sm"
          onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Terminal"
        >
          <div className="rise w-full max-w-2xl">
            <Terminal autoFocus onNavigate={() => setOpen(false)} height="h-[min(420px,55vh)]" title="abhinav@iitkgp: ~ (Esc to close)" />
          </div>
        </div>
      )}
    </>
  );
}
