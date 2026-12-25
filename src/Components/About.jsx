const INFO = [
  ['Full name', 'Chanrithi Choch'],
  ['Education', 'National University of Cheasim Kamchaymear'],
  ['Location', 'Cambodia'],
  ['Focus', 'Full-stack web development'],
  ['Email', 'chochchanrithi@gmail.com'],
  ['Telegram', '@ChanrithiKH'],
];

const SERVICES = [
  {
    title: 'Frontend',
    text: 'Responsive pages with React.js and Tailwind CSS.',
    langs: ['HTML', 'CSS', 'JavaScript', 'JSX'],
  },
  {
    title: 'Backend',
    text: 'Server-side features with PHP.',
    langs: ['PHP', 'JSON'],
  },
  {
    title: 'Database',
    text: 'Data design and storage with MySQL.',
    langs: ['SQL ', 'MySQL'],
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-slate-200 bg-white"
    >
      <div className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid items-center gap-12 md:grid-cols-[1fr_1.6fr]">
          {/* Photo: public/rithii.jpg */}
          <div className="relative mx-auto w-full max-w-xs">
            <div
              aria-hidden="true"
              className="absolute inset-0 -translate-x-4 translate-y-4 rounded-2xl bg-gradient-to-br from-teal-600 to-teal-900"
            />
            <img
              src={`${process.env.PUBLIC_URL}/rithii.jpg`}
              alt="Portrait of Chanrithi Choch"
              className="relative aspect-[3/4] w-full rounded-2xl border-4 border-white object-cover shadow-2xl"
            />
          </div>

          <div>
            <h2 className="text-3xl font-bold text-teal-900 md:text-4xl">
              About me
            </h2>
            <div className="mt-3 h-1 w-16 rounded-full bg-amber-400" />
            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              I am a student who builds full-stack web applications alongside my
              studies. I enjoy turning ideas into practical websites, from the
              user interface to the database.
            </p>

            <dl className="mt-8 grid gap-x-8 sm:grid-cols-2">
              {INFO.map(([label, value]) => (
                <div key={label} className="border-b border-slate-200 py-3">
                  <dt className="text-sm font-semibold text-teal-700">
                    {label}
                  </dt>
                  <dd className="mt-1 break-words text-slate-800">{value}</dd>
                </div>
              ))}
            </dl>

            <a
              href="#contact"
              className="mt-8 inline-block rounded-full bg-teal-800 px-7 py-3 font-semibold text-white shadow-md hover:bg-teal-900"
            >
              Contact me
            </a>
          </div>
        </div>

        <ul className="mt-16 grid gap-6 md:grid-cols-3">
          {SERVICES.map((s) => (
            <li
              key={s.title}
              className="rounded-xl border border-slate-200 border-t-4 border-t-teal-700 bg-[#ffffff] p-6 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
            >
              <h3 className="text-xl font-bold !text-teal-900">{s.title}</h3>
              <p className="mt-2 !text-slate-600">{s.text}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {s.langs.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-full bg-[#ccfbf1] px-3 py-1 text-sm font-semibold !text-teal-900"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default About;
