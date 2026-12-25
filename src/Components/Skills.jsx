import { useState } from 'react';

const SKILLS = [
  { name: 'HTML', level: 90, group: 'Frontend', text: 'Page structure' },
  { name: 'CSS', level: 80, group: 'Frontend', text: 'Styling and layout' },
  {
    name: 'JavaScript',
    level: 70,
    group: 'Frontend',
    text: 'Interaction and logic',
  },
  {
    name: 'React.js',
    level: 70,
    group: 'Frontend',
    text: 'Reusable components',
  },
  {
    name: 'Tailwind CSS',
    level: 75,
    group: 'Frontend',
    text: 'Responsive design',
  },
  { name: 'PHP', level: 70, group: 'Backend', text: 'Server-side code' },
  { name: 'MySQL', level: 70, group: 'Backend', text: 'Database' },
  { name: 'JWT', level: 60, group: 'Backend', text: 'Login authentication' },
  {
    name: 'Chart.js',
    level: 60,
    group: 'Tools',
    text: 'Charts and dashboards',
  },
  { name: 'XAMPP', level: 80, group: 'Tools', text: 'Local server' },
  {
    name: 'phpMyAdmin',
    level: 75,
    group: 'Tools',
    text: 'Database management',
  },
  {
    name: 'Telegram Bot',
    level: 65,
    group: 'Tools',
    text: 'Contact form messages',
  },
];

const FILTERS = ['All', 'Frontend', 'Backend', 'Tools'];

const Skills = () => {
  const [filter, setFilter] = useState('All');
  const shown = SKILLS.filter((s) => filter === 'All' || s.group === filter);

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-t border-slate-200 bg-slate-50"
    >
      <div className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-3xl font-bold text-teal-900 md:text-4xl">Skills</h2>
        <div className="mt-3 h-1 w-16 rounded-full bg-amber-400" />

        {/* Filter buttons */}
        <div className="mt-8 flex flex-wrap gap-3">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`rounded-full border-2 border-teal-700 px-5 py-2 text-sm font-semibold transition ${
                filter === f
                  ? 'bg-teal-700 text-white'
                  : 'text-teal-600 hover:bg-teal-700 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {shown.map((s) => (
            <li
              key={s.name}
              className="rounded-xl bg-[#ffffff] p-5 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-teal-600 to-teal-900 text-lg font-bold !text-white">
                {s.name.slice(0, 2)}
              </span>
              <h3 className="mt-4 text-lg font-bold !text-teal-900">
                {s.name}
              </h3>
              <p className="mt-1 text-sm !text-slate-600">{s.text}</p>

              {/* Percentage bar */}
              <div className="mt-4 flex items-center gap-3">
                <div
                  role="progressbar"
                  aria-label={`${s.name} level`}
                  aria-valuenow={s.level}
                  aria-valuemin="0"
                  aria-valuemax="100"
                  className="h-2 flex-1 overflow-hidden rounded-full bg-[#e2e8f0]"
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-teal-600 to-amber-400 transition-all duration-700"
                    style={{ width: `${s.level}%` }}
                  />
                </div>
                <span className="text-sm font-bold !text-teal-900">
                  {s.level}%
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Skills;
