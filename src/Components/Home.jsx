// ==========================================
// 01. IMPORT REACT HOOKS
// ==========================================

// useState: Stores and updates component data.
// useEffect: Runs code after the component renders.
import { useEffect, useState } from 'react';

// ==========================================
// 02. ROLES ARRAY
// ==========================================

// These are the job titles displayed
// with the typing animation.
const ROLES = [
  'Full-stack web developer',
  'React.js developer',
  'IT student',
];

// ==========================================
// 03. CONTACTS ARRAY
// ==========================================

// Stores contact information in an array.
// We use map() later to display each contact.
const CONTACTS = [
  {
    name: 'Telegram',
    value: '@YourTelegram',
    link: 'https://t.me/YourTelegram',
    icon: '✈️',
  },
  {
    name: 'Phone',
    value: 'Your phone number',
    link: 'tel:+000000000',
    icon: '📞',
  },
  {
    name: 'Email',
    value: 'your@email.com',
    link: 'mailto:your@email.com',
    icon: '✉️',
  },
  {
    name: 'Facebook',
    value: 'My Facebook',
    link: 'https://facebook.com/',
    icon: '📘',
  },
  {
    name: 'GitHub',
    value: 'My GitHub',
    link: 'https://github.com/',
    icon: '💻',
  },
];

// ==========================================
// 04. HOME COMPONENT & useState
// ==========================================

function Home() {
  // index: Stores the current role position.
  // setIndex: Changes the role position.
  const [index, setIndex] = useState(0);

  // text: Stores the text currently displayed.
  // setText: Updates the displayed text.
  const [text, setText] = useState('');

  // deleting: Checks whether the animation
  // is typing or deleting characters.
  const [deleting, setDeleting] = useState(false);

  // ==========================================
  // 05. TYPING EFFECT WITH useEffect
  // ==========================================

  useEffect(() => {
    // Get the current role from the ROLES array.
    const currentRole = ROLES[index];

    // Store the timeout ID so we can clear it.
    let timer;

    if (!deleting) {
      // Add one character while typing.
      const nextText = currentRole.slice(0, text.length + 1);

      // Update the displayed text.
      timer = setTimeout(() => {
        setText(nextText);
      }, 100);

      // When the full word is displayed,
      // wait before starting to delete.
      if (nextText === currentRole) {
        timer = setTimeout(() => {
          setDeleting(true);
        }, 1200);
      }
    } else {
      // Remove one character while deleting.
      const nextText = currentRole.slice(0, text.length - 1);

      // Update the displayed text.
      timer = setTimeout(() => {
        setText(nextText);
      }, 50);

      // When the text becomes empty,
      // move to the next role.
      if (nextText === '') {
        setDeleting(false);

        // Go to the next role.
        // Return to the first role after the last one.
        setIndex((prevIndex) => (prevIndex + 1) % ROLES.length);
      }
    }

    // Cleanup: Clear the previous timeout
    // before running the effect again.
    return () => clearTimeout(timer);
  }, [text, deleting, index]);

  // ==========================================
  // 06. SECTION & GRID LAYOUT
  // ==========================================

  return (
    // Main Home section.
    // id="home" allows the navbar to link here.
    <section
      id="home"
      className="min-h-screen bg-slate-950 text-white flex items-center"
    >
      {/* Main container controls width and spacing. */}
      <div className="max-w-7xl mx-auto px-6 py-20 w-full">
        {/* Responsive Grid:
            1 column on mobile.
            2 columns on large screens. */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* ==========================================
              07. ANIMATED SVG TEXT RING
          ========================================== */}

          <div className="flex justify-center items-center order-1 lg:order-2">
            {/* Relative container for image and SVG. */}
            <div className="relative w-72 h-72 sm:w-96 sm:h-96">
              {/* Rotating circular text. */}
              <svg
                viewBox="0 0 300 300"
                className="absolute inset-0 w-full h-full animate-spin"
                style={{ animationDuration: '15s' }}
              >
                {/* Define circular text path. */}
                <defs>
                  <path
                    id="circlePath"
                    d="
                      M 150,150
                      m -115,0
                      a 115,115 0 1,1 230,0
                      a 115,115 0 1,1 -230,0
                    "
                  />
                </defs>

                {/* Text follows the circular path. */}
                <text
                  fill="currentColor"
                  className="text-[13px] font-bold tracking-[4px]"
                >
                  <textPath href="#circlePath">
                    RITHII DEV • FULL STACK DEVELOPER •
                  </textPath>
                </text>
              </svg>

              {/* ==========================================
                  08. PROFILE IMAGE
              ========================================== */}

              {/* Center the profile image inside the circle. */}
              <div className="absolute inset-8 rounded-full overflow-hidden border-4 border-cyan-400 shadow-lg shadow-cyan-500/30">
                <img
                  src={`${process.env.PUBLIC_URL}/me.jpg`}
                  alt="My Profile"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* ==========================================
              09. INTRODUCTION & HEADING
          ========================================== */}

          <div className="order-2 lg:order-1 text-center lg:text-left">
            {/* Small introduction text. */}
            <p className="text-cyan-400 text-lg font-semibold mb-3">
              Hello, I'm
            </p>

            {/* Main heading. */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-5">
              Chanrithi Choch
            </h1>

            {/* Animated job title. */}
            <h2 className="text-xl sm:text-2xl font-semibold mb-6">
              <span className="text-white">I'm a </span>

              {/* Typing animation text. */}
              <span className="text-cyan-400">{text}</span>

              {/* Blinking cursor. */}
              <span className="text-cyan-400 animate-pulse">|</span>
            </h2>

            {/* ==========================================
                10. DESCRIPTION PARAGRAPH
            ========================================== */}

            <p className="text-slate-400 leading-relaxed text-base sm:text-lg max-w-xl mx-auto lg:mx-0 mb-8">
              I am an Information Technology student who loves coding and
              building modern websites and applications. My goal is to become a
              Full-stack Developer and create useful digital experiences.
            </p>

            {/* ==========================================
                11. ACTION BUTTONS
            ========================================== */}

            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-10">
              {/* Projects button:
                  Navigates to the Projects section. */}
              <a
                href="#projects"
                className="bg-cyan-500 hover:bg-cyan-600 text-white px-7 py-3 rounded-lg font-semibold transition duration-300"
              >
                View Projects
              </a>

              {/* Contact button:
                  Navigates to the Contact section. */}
              <a
                href="#contact"
                className="border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-950 px-7 py-3 rounded-lg font-semibold transition duration-300"
              >
                Contact Me
              </a>
            </div>

            {/* ==========================================
                12. CONTACT LINKS WITH map()
            ========================================== */}

            {/* map() creates a contact card for each item. */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3">
              {CONTACTS.map((contact, index) => (
                // key helps React identify each item.
                <a
                  key={index}
                  href={contact.link}
                  // Open external websites in a new tab.
                  target={
                    contact.link.startsWith('http') ? '_blank' : undefined
                  }
                  // Security for external links.
                  rel={
                    contact.link.startsWith('http')
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-4 py-3 rounded-lg transition duration-300"
                >
                  {/* Contact icon. */}
                  <span className="text-xl">{contact.icon}</span>

                  {/* Contact name. */}
                  <span className="text-sm text-slate-300">{contact.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// 14. EXPORT HOME COMPONENT
// ==========================================

export default Home;
