const EMAIL = 'chochchanrithi@gmail.com';

const CONTACTS = [
  { label: 'Email', value: EMAIL, url: `mailto:${EMAIL}`, icon: '@' },
  {
    label: 'Phone',
    value: '096 430 3874',
    url: 'tel:+855964303874',
    icon: '☎',
  },
  {
    label: 'Telegram',
    value: '@ChanrithiKH',
    url: 'https://t.me/ChanrithiKH',
    icon: '➤',
  },
];

// Put your own page links here
const SOCIALS = [
  { name: 'GitHub', url: 'https://github.com/' },
  { name: 'Facebook', url: 'https://facebook.com/' },
];

const field =
  'w-full rounded-lg border border-[#cbd5e1] p-3 focus:outline-none focus:ring-2 focus:ring-teal-600';

const Contact = () => {
  // Opens the visitor's email app with the message filled in
  const send = (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const body = `${data.get('message')}\n\n${data.get('name')} (${data.get('email')})`;
    window.location.href = `mailto:${EMAIL}?subject=Portfolio message&body=${encodeURIComponent(body)}`;
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-slate-200 bg-slate-50"
    >
      <div className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-center text-3xl font-bold text-teal-900 md:text-4xl">
          Contact me
        </h2>
        <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-amber-400" />
        <p className="mt-5 text-center text-lg text-slate-600">
          Have a project or a question? Send me a message.
        </p>

        <div className="mt-10 grid overflow-hidden rounded-3xl shadow-2xl md:grid-cols-[1fr_1.4fr]">
          {/* Contact details */}
          <div className="bg-gradient-to-br from-teal-700 to-teal-950 p-8">
            <h3 className="text-2xl font-bold !text-white">Get in touch</h3>
            <div className="mt-8 space-y-5">
              {CONTACTS.map((c) => (
                <a
                  key={c.label}
                  href={c.url}
                  target={c.url.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="group flex items-center gap-4"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-400 text-xl font-bold !text-teal-950 transition group-hover:scale-110">
                    {c.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm !text-teal-200">
                      {c.label}
                    </span>
                    <span className="block break-all font-semibold !text-white">
                      {c.value}
                    </span>
                  </span>
                </a>
              ))}
            </div>

            <div className="mt-10 flex gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-teal-300 px-4 py-2 text-sm font-semibold !text-white hover:bg-teal-600"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>

          {/* Message form */}
          <form onSubmit={send} className="space-y-4 bg-[#ffffff] p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                name="name"
                required
                placeholder="Your name"
                aria-label="Your name"
                className={field}
              />
              <input
                name="email"
                type="email"
                required
                placeholder="Your email"
                aria-label="Your email"
                className={field}
              />
            </div>
            <textarea
              name="message"
              rows="6"
              required
              placeholder="Your message"
              aria-label="Your message"
              className={field}
            />
            <button
              type="submit"
              className="w-full rounded-lg bg-teal-700 py-3 font-semibold !text-white shadow-md transition hover:-translate-y-0.5 hover:bg-teal-800"
            >
              Send message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
