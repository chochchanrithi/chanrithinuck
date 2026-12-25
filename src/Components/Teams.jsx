// Photos are in the public folder. Edit each name and role.
const TEAM = [
  { name: "Mangju", role: "Full-stack developer", photo: "mangju.jpg", skills: ["Backend", "Database"] },
  { name: "ChanRithi", role: "Frontend", photo: "rithi.jpg", skills: ["Frontend", "Backend"] },
  { name: "Phearum", role: "Team member", photo: "phearum.jpg", skills: ["Frontend", "UI design"] },
  { name: "Reakdy", role: "Team member", photo: "reakdy.jpg", skills: ["Database"] },
  { name: "Viseth", role: "Team member", photo: "Viseth.jpg", skills: ["Frontend"] },
  { name: "Makara", role: "Team member", photo: "makara.jpg", skills: ["Content creator"] },
];

const Teams = () => {
  return (
    <section id="teams" className="scroll-mt-20 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-center text-3xl font-bold text-teal-900 md:text-4xl">Team members</h2>
        <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-amber-400" />

        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((m) => (
            <li
              key={m.name}
              className="group overflow-hidden rounded-2xl bg-[#ffffff] text-center shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Large photo */}
              <div className="h-80 overflow-hidden bg-gradient-to-br from-teal-600 to-teal-950">
                <img
                  src={`${process.env.PUBLIC_URL}/${m.photo}`}
                  alt={m.name}
                  className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-110"
                />
              </div>

              <div className="border-t-4 border-amber-400 p-6">
                <h3 className="text-xl font-bold !text-teal-900">{m.name}</h3>
                <p className="mt-1 !text-slate-600">{m.role}</p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {m.skills.map((skill) => (
                    <span key={skill} className="rounded-full bg-[#ccfbf1] px-3 py-1 text-sm font-semibold !text-teal-900">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Teams;