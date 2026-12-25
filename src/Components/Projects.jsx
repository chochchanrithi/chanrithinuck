// Images go in the public folder
const PROJECTS = [
  {
    name: 'Portfolio',
    text: 'My personal website with a responsive design.',
    tags: ['React.js', 'Tailwind CSS'],
    image: 'me.jpg',
    link: 'https://chanrithinuck.vercel.app/',
  },
  {
    name: 'POS System',
    text: 'Point of sale system for a System Analysis and Design course.',
    tags: ['System analysis', 'Database'],
    image: 'teacher Seyha.jpg',
    link: '#',
  },
  {
    name: 'E-Commerce',
    text: 'Online shopping website with products and a shopping cart.',
    tags: ['Web app', 'Online shop'],
    image: 'E.jpg',
    link: '#',
  },
  {
    name: 'FixGo',
    text: 'Frontend for a repair service app, inspired by Uber and Grab.',
    tags: ['Frontend', 'Web app'],
    image: 'fix go.png',
    link: '#',
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t border-slate-200 bg-white"
    >
      <div className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-3xl font-bold text-teal-900 md:text-4xl">
          Projects
        </h2>
        <div className="mt-3 h-1 w-16 rounded-full bg-amber-400" />

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROJECTS.map((p) => (
            <article
              key={p.name}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 shadow-md transition hover:-translate-y-1 hover:shadow-2xl"
            >
              {/* Clicking the picture also opens the project */}
              <a
                href={p.link !== '#' ? p.link : undefined}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${p.name}`}
                className="block"
              >
                <div className="h-52 overflow-hidden bg-gradient-to-br from-teal-600 to-teal-900">
                  {p.image ? (
                    <img
                      src={`${process.env.PUBLIC_URL}/${p.image}`}
                      alt={`${p.name} preview`}
                      className={`h-full w-full transition duration-500 group-hover:scale-105 ${
                        p.name === 'E-Commerce'
                          ? 'object-contain bg-[#fdb813]'
                          : 'object-cover object-[center_25%]'
                      }`}
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-3xl font-bold text-white">
                      {p.name}
                    </div>
                  )}
                </div>
              </a>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl font-bold text-teal-950">{p.name}</h3>
                <p className="mt-3 flex-1 text-slate-600">{p.text}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded bg-teal-50 px-2 py-1 text-sm text-teal-800"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                {p.link !== '#' ? (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 font-semibold text-teal-800 underline"
                  >
                    View project
                  </a>
                ) : (
                  <span className="mt-5 text-sm text-slate-500">
                    Coming soon
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
