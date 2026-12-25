import { useEffect, useState } from "react";

const LINKS = ["Home", "About", "Skills", "Projects", "Courses", "Teams", "Contact"];

// Extra words that help the search find each section
const KEYWORDS = {
  Home: "welcome start",
  About: "education university me",
  Skills: "html css javascript react tailwind php mysql",
  Projects: "pos fixgo portfolio work",
  Courses: "certificates study",
  Teams: "members",
  Contact: "email message telegram facebook github",
};

const iconButton =
  "rounded-full p-2 text-teal-900 transition hover:bg-teal-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400";

const Icon = ({ children }) => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    {children}
  </svg>
);

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [panel, setPanel] = useState(""); // "search", "settings" or ""
  const [query, setQuery] = useState("");
  const [dark, setDark] = useState(() => localStorage.getItem("dark") === "true");
  const [size, setSize] = useState(() => localStorage.getItem("size") || "16px");

  // Apply and remember the settings
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.style.fontSize = size;
    localStorage.setItem("dark", dark);
    localStorage.setItem("size", size);
  }, [dark, size]);

  const [scrolled, setScrolled] = useState(false);

  // Stronger shadow after scrolling, and close menus with Escape
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    const onKey = (e) => {
      if (e.key === "Escape") {
        setPanel("");
        setOpen(false);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const toggle = (name) => {
    setPanel(panel === name ? "" : name);
    setOpen(false);
    setQuery("");
  };

  const results = LINKS.filter((name) =>
    `${name} ${KEYWORDS[name]}`.toLowerCase().includes(query.trim().toLowerCase())
  );

  // Highlight the link of the section on screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    LINKS.forEach((name) => {
      const section = document.getElementById(name.toLowerCase());
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  const linkClass = (id) =>
    `relative block rounded-md px-3 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
      active === id
        ? "text-teal-700"
        : "text-slate-600 hover:bg-teal-50 hover:text-teal-800"
    }`;

  // Amber line under the current section
  const underline = (id) => (
    <span
      className={`absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-amber-400 transition-transform duration-300 ${
        active === id ? "scale-x-100" : "scale-x-0"
      }`}
    />
  );

  return (
    <header
      className={`sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? "shadow-xl shadow-slate-900/10" : "shadow-md shadow-slate-900/5"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#home" className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-teal-900">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-teal-600 to-teal-900 text-lg text-white shadow-md">
            {"</>"}
          </span>
          <span>
            RITHII <span className="text-amber-500">DEV</span>
          </span>
        </a>

        <ul className="hidden gap-1 lg:flex">
          {LINKS.map((name) => (
            <li key={name}>
              <a href={`#${name.toLowerCase()}`} className={linkClass(name.toLowerCase())}>
                {name}
                {underline(name.toLowerCase())}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <button type="button" onClick={() => toggle("search")} aria-label="Search"
            aria-expanded={panel === "search"} className={iconButton}>
            <Icon>
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-4-4" />
            </Icon>
          </button>

          <button type="button" onClick={() => toggle("settings")} aria-label="Settings"
            aria-expanded={panel === "settings"} className={iconButton}>
            <Icon>
              <path d="M4 7h10M18 7h2M4 17h2M10 17h10" />
              <circle cx="16" cy="7" r="2" />
              <circle cx="8" cy="17" r="2" />
            </Icon>
          </button>

          <a href="#contact" className="ml-2 hidden rounded-full bg-teal-700 px-5 py-2 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-teal-800 sm:block">
            Hire me
          </a>

          <button
            type="button"
            onClick={() => {
              setOpen(!open);
              setPanel("");
            }}
            aria-expanded={open}
            aria-label="Toggle menu"
            className="rounded-md p-2 text-2xl leading-none text-teal-900 lg:hidden"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {panel === "search" && (
        <div className="absolute right-4 top-full mt-2 w-72 rounded-xl border border-slate-200 bg-white p-3 shadow-xl">
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search..."
            aria-label="Search sections"
            className="w-full rounded-md border border-slate-300 p-2 focus:outline-none focus:ring-2 focus:ring-teal-600"
          />
          <ul className="mt-2">
            {results.map((name) => (
              <li key={name}>
                <a href={`#${name.toLowerCase()}`} onClick={() => setPanel("")}
                  className={linkClass(name.toLowerCase())}>
                  {name}
                </a>
              </li>
            ))}
            {results.length === 0 && <li className="p-2 text-sm text-slate-500">No results</li>}
          </ul>
        </div>
      )}

      {panel === "settings" && (
        <div className="absolute right-4 top-full mt-2 w-64 space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xl">
          <label className="flex items-center justify-between font-medium text-slate-700">
            Dark mode
            <input type="checkbox" checked={dark} onChange={() => setDark(!dark)}
              className="h-5 w-5 accent-teal-700" />
          </label>
          <label className="flex items-center justify-between font-medium text-slate-700">
            Text size
            <select value={size} onChange={(e) => setSize(e.target.value)}
              className="rounded-md border border-slate-300 bg-white p-1">
              <option value="14px">Small</option>
              <option value="16px">Normal</option>
              <option value="18px">Large</option>
            </select>
          </label>
        </div>
      )}

      {open && (
        <ul className="space-y-1 border-t border-slate-200 bg-white px-5 py-3 lg:hidden">
          {LINKS.map((name) => (
            <li key={name}>
              <a
                href={`#${name.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className={linkClass(name.toLowerCase())}
              >
                {name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
};

export default Navbar;