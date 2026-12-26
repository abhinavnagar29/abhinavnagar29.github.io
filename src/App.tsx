import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import TerminalModal from "./components/TerminalModal";
import Home from "./pages/Home";
import CaseStudy from "./pages/CaseStudy";
import NotFound from "./pages/NotFound";

function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if (hash) {
      // Wait a frame so the target section exists after a route change.
      // Fonts change text height, so let them load before measuring.
      let cancelled = false;
      document.fonts.ready.then(() =>
        requestAnimationFrame(() => {
          if (!cancelled) document.getElementById(hash.slice(1))?.scrollIntoView();
        }),
      );
      return () => {
        cancelled = true;
      };
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, key]); // key: clicking the same link again scrolls again
  return null;
}

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <ScrollManager />
      <Nav />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/:slug" element={<CaseStudy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <TerminalModal />
    </>
  );
}
