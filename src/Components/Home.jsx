import { useEffect, useState } from "react";

const ROLES = ["Full-stack web developer", "React.js developer", "IT student"];

const CONTACTS = [
  { label: "Telegram", value: "@ChanrithiKH", url: "https://t.me/ChanrithiKH" },
  { label: "Phone", value: "096 430 3874", url: "tel:+855964303874" },
  { label: "Email", value: "chochchanrithi@gmail.com", url: "mailto:chochchanrithi@gmail.com" },
  // Put your own page links below
  { label: "Facebook", value: "My profile", url: "https://facebook.com/" },
  { label: "GitHub", value: "My code", url: "https://github.com/" },
];

const Home = () => {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  // Typing effect
  useEffect(() => {
    const role = ROLES[index];
    const done = !deleting && text === role;
    const timer = setTimeout(() => {
      if (done) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setIndex((index + 1) % ROLES.length);
      } else setText(role.slice(0, text.length + (deleting ? -1 : 1)));
    }, done ? 1500 : deleting ? 40 : 90);
    return () => clearTimeout(timer);
  }, [text, deleting, index]);

  return (
    <section id="home" className="scroll-mt-20 bg-slate-50">
      <div className="mx-auto grid min-h-[85vh] max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1fr_1.3fr]">
        {/* Photo: public/me.jpg */}
        <div className="relative mx-auto aspect-square w-full max-w-md">
          <svg
            viewBox="0 0 200 200"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full animate-[spin_20s_linear_infinite] motion-reduce:animate-none"
          >
            <path id="ring" fill="none" d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" />
            <text className="fill-teal-700 text-[11px] font-bold">
              <textPath href="#ring" textLength="550">
                RITHII DEV ★ WEB DEVELOPER ★ REACT.JS ★ TAILWIND CSS ★
              </textPath>
            </text>
          </svg>
          <img
            src={`${process.env.PUBLIC_URL}/me.jpg`}
            alt="ChanRithi at an ancient stone statue"
            className="absolute inset-[13%] h-[74%] w-[74%] rounded-full border-8 border-amber-400 object-cover object-[40%_30%] shadow-2xl"
          />
        </div>

        <div>
          <p className="mb-3 text-lg font-semibold text-teal-700">Hello, I'm ChanRithi</p>
          <h1 className="min-h-[2.5em] text-4xl font-extrabold leading-tight text-teal-950 md:text-6xl">
            {text}
            <span className="animate-pulse text-amber-500">|</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-slate-600">
            I build web applications with React.js, Tailwind CSS, PHP and MySQL.
            I enjoy turning ideas into websites that are simple and easy to use.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="rounded-md bg-teal-800 px-6 py-3 font-semibold text-white hover:bg-teal-900">
              See my projects
            </a>
            <a href="#contact" className="rounded-md border-2 border-teal-800 px-6 py-3 font-semibold text-teal-800 hover:bg-teal-50">
              Contact me
            </a>
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {CONTACTS.map((c) => (
              <li key={c.label}>
                <a
                  href={c.url}
                  target={c.url.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="block rounded-lg border border-slate-200 px-4 py-2 hover:border-teal-700"
                >
                  <span className="block text-sm font-semibold text-teal-700">{c.label}</span>
                  <span className="block break-all text-slate-700">{c.value}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
};

export default Home;