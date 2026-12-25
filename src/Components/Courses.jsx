// Edit: by, year, topics and link (link: "" hides the certificate button)
const COURSES = [
  {
    name: 'Frontend Development',
    icon: '</>',
    by: 'School or platform',
    year: 'Year',
    topics: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS'],
    link: '',
  },
  {
    name: 'Backend Development',
    icon: '{ }',
    by: 'School or platform',
    year: 'Year',
    topics: ['PHP', 'MySQL', 'JWT', 'API'],
    link: '',
  },
  {
    name: 'Full-Stack Development',
    icon: 'FS',
    by: 'School or platform',
    year: 'Year',
    topics: ['React.js', 'PHP', 'MySQL', 'Admin dashboard'],
    link: '',
  },
];

const Courses = () => {
  return (
    <section
      id="courses"
      className="scroll-mt-20 border-t border-slate-200 bg-slate-50"
    >
      <div className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-3xl font-bold text-teal-900 md:text-4xl">
          Courses and certificates
        </h2>
        <div className="mt-3 h-1 w-16 rounded-full bg-amber-400" />
        <p className="mt-5 max-w-2xl text-lg text-slate-600">
          What I study to improve my web development skills.
        </p>

        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {COURSES.map((c) => (
            <li
              key={c.name}
              className="group flex flex-col overflow-hidden rounded-2xl bg-[#ffffff] shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="flex h-32 items-center justify-center bg-gradient-to-br from-teal-600 to-teal-950">
                <span className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-amber-400 text-xl font-extrabold !text-white transition duration-300 group-hover:rotate-6 group-hover:scale-110">
                  {c.icon}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold !text-teal-900">{c.name}</h3>
                <p className="mt-1 text-sm !text-slate-500">
                  {c.by}, {c.year}
                </p>

                <div className="mt-4 flex flex-1 flex-wrap content-start gap-2">
                  {c.topics.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-[#ccfbf1] px-3 py-1 text-sm font-medium !text-teal-900"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {c.link && (
                  <a
                    href={c.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 rounded-lg bg-teal-700 py-3 text-center font-semibold !text-white hover:bg-teal-800"
                  >
                    View certificate
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Courses;
