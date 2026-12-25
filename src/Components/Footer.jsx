const LINKS = ["Home", "About", "Skills", "Projects", "Courses", "Teams", "Contact"];

// Put your own GitHub and Facebook links here
const SOCIALS = [
  { name: "GitHub", url: "https://github.com/" },
  { name: "Facebook", url: "https://facebook.com/" },
  { name: "Telegram", url: "https://t.me/ChanrithiKH" },
];

const Footer = () => {
  return (
    <footer className="border-t-4 border-amber-400 bg-gradient-to-br from-teal-900 to-slate-950 text-teal-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <a href="#home" className="text-2xl font-extrabold text-white">
            RITHII <span className="text-amber-400">DEV</span>
          </a>
          <p className="mt-4 max-w-xs leading-relaxed">
            Building full-stack web applications with React.js, PHP and MySQL.
          </p>
        </div>

        <nav aria-label="Footer">
          <h3 className="text-lg font-bold text-white">Quick links</h3>
          <ul className="mt-4 grid grid-cols-2 gap-2">
            {LINKS.map((name) => (
              <li key={name}>
                <a href={`#${name.toLowerCase()}`} className="transition hover:text-amber-400">
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-lg font-bold text-white">Connect with me</h3>
          <a href="mailto:chochchanrithi@gmail.com" className="mt-4 block break-all hover:text-amber-400">
            chochchanrithi@gmail.com
          </a>
          <div className="mt-5 flex flex-wrap gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-teal-400 px-4 py-2 text-sm font-semibold transition hover:-translate-y-1 hover:border-amber-400 hover:bg-amber-400 hover:text-slate-900"
              >
                {s.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-teal-800 px-5 py-5 text-center text-sm">
        © {new Date().getFullYear()} RITHII DEV. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;