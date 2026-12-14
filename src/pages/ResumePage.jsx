import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Printer } from 'lucide-react';
import portfolio from '../data/portfolio.json';
import { trackEvent } from '../utils/analytics';

export default function ResumePage() {
  const { identity } = portfolio;

  useEffect(() => {
    document.title = 'Resume — Nitish Kumar | IIT (BHU) Varanasi';
    trackEvent('resume_view');
  }, []);

  return (
    <main id="main-content" className="py-8 sm:py-12">
      <style>{`
        @media print {
          @page {
            size: A4 portrait;
            margin: 0.5cm 0.6cm;
          }
        }
      `}</style>

      <div className="mx-auto max-w-[860px] px-3 sm:px-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link
            to="/"
            className="nb-shadow-sm inline-flex items-center gap-2 border-2 border-line bg-surface px-3 py-1.5 font-mono text-xs font-bold text-ink hover:border-[var(--tn-blue)]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Portfolio</span>
          </Link>

          <button
            type="button"
            onClick={() => {
              trackEvent('resume_print_pdf');
              window.print();
            }}
            className="nb-shadow-sm inline-flex items-center gap-2 border-2 px-4 py-1.5 font-mono text-xs font-bold uppercase text-black"
            style={{ borderColor: 'var(--tn-blue)', backgroundColor: 'var(--tn-blue)' }}
          >
            <Printer className="h-4 w-4" />
            <span>Print / Save as PDF</span>
          </button>
        </div>

        {/* Exact LaTeX A4 Academic Resume Sheet */}
        <article
          style={{
            fontFamily: "'Latin Modern Roman', 'CMU Serif', Georgia, 'Times New Roman', serif",
          }}
          className="border-2 border-line bg-white p-5 text-[12.5px] leading-[1.32] text-black shadow-2xl sm:px-8 sm:py-7 print:border-0 print:p-0 print:shadow-none"
        >
          {/* Header */}
          <header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
            <div className="flex items-center gap-3.5">
              {/* IIT (BHU) Crest Seal */}
              <div
                aria-hidden="true"
                className="flex h-[74px] w-[74px] shrink-0 items-center justify-center rounded-full border-2 border-[#7A1C24] bg-[#FDF9F9] p-1 text-center"
              >
                <div className="flex h-full w-full flex-col items-center justify-center rounded-full border border-[#7A1C24]/70 leading-none">
                  <span className="text-[7px] font-bold tracking-tight text-[#7A1C24]">
                    IIT (BHU)
                  </span>
                  <span className="my-0.5 text-[11px] font-extrabold text-[#7A1C24]">ॐ</span>
                  <span className="text-[6px] font-semibold tracking-wider text-[#7A1C24]">
                    VARANASI
                  </span>
                </div>
              </div>

              <div className="leading-[1.28]">
                <h1 className="text-[23px] font-bold tracking-tight text-black">Nitish Kumar</h1>
                <p className="text-[13px] text-black">Bachelor of Technology</p>
                <p className="text-[13px] text-black">in Mining Engineering and Technology</p>
                <p className="text-[13px] text-black">
                  Indian Institute of Technology (BHU) Varanasi
                </p>
              </div>
            </div>

            <div className="text-[12.5px] leading-[1.38] text-black sm:text-right">
              <p>+91-7319890280</p>
              <p>
                <a href={`mailto:${identity.email}`} className="text-[#0000EE] hover:underline">
                  {identity.email}
                </a>
              </p>
              <p>
                <a
                  href={identity.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="italic text-[#0000EE] hover:underline"
                >
                  GitHub
                </a>
              </p>
              <p>
                <a
                  href={identity.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="italic text-[#0000EE] hover:underline"
                >
                  LinkedIn
                </a>{' '}
                |{' '}
                <a
                  href="https://myportfolio-gamma-lemon-46.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="italic text-[#0000EE] hover:underline"
                >
                  Portfolio
                </a>
              </p>
            </div>
          </header>

          {/* EDUCATION */}
          <section className="mt-2.5">
            <h2
              style={{ fontVariant: 'small-caps' }}
              className="border-b border-black pb-0.5 text-[14px] font-bold tracking-wide text-black"
            >
              Education
            </h2>
            <div className="mt-1.5 overflow-x-auto">
              <table className="w-full border-collapse border border-black text-[12px]">
                <thead>
                  <tr className="text-center font-bold">
                    <th className="border border-black px-2 py-0.5">Degree</th>
                    <th className="border border-black px-2 py-0.5">Institute</th>
                    <th className="border border-black px-2 py-0.5">Board / University</th>
                    <th className="border border-black px-2 py-0.5">CGPA/Percentage</th>
                    <th className="border border-black px-2 py-0.5">Year</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-black px-2 py-0.5 text-center">B.Tech</td>
                    <td className="border border-black px-2 py-0.5 text-center">
                      Indian Institute of Technology (BHU) Varanasi
                    </td>
                    <td className="border border-black px-2 py-0.5 text-center">-</td>
                    <td className="border border-black px-2 py-0.5 text-center">8.46</td>
                    <td className="border border-black px-2 py-0.5 text-center">2023-2027</td>
                  </tr>
                  <tr>
                    <td className="border border-black px-2 py-0.5 text-center">
                      Senior Secondary
                    </td>
                    <td className="border border-black px-2 py-0.5 text-center">
                      Gaya College, Gaya
                    </td>
                    <td className="border border-black px-2 py-0.5 text-center">BSEB</td>
                    <td className="border border-black px-2 py-0.5 text-center">85.80%</td>
                    <td className="border border-black px-2 py-0.5 text-center">2023</td>
                  </tr>
                  <tr>
                    <td className="border border-black px-2 py-0.5 text-center">Matriculation</td>
                    <td className="border border-black px-2 py-0.5 text-center">
                      Utkramit High School, Dobhi, Gaya
                    </td>
                    <td className="border border-black px-2 py-0.5 text-center">BSEB</td>
                    <td className="border border-black px-2 py-0.5 text-center">90.60%</td>
                    <td className="border border-black px-2 py-0.5 text-center">2021</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* EXPERIENCE */}
          <section className="mt-2.5">
            <h2
              style={{ fontVariant: 'small-caps' }}
              className="border-b border-black pb-0.5 text-[14px] font-bold tracking-wide text-black"
            >
              Experience
            </h2>
            <div className="mt-1">
              <div className="flex items-baseline justify-between gap-2">
                <p>
                  • <strong>Beckkon Systems</strong> | <em>Software Developer Intern</em>
                </p>
                <span className="shrink-0 text-[11.5px] italic">May 2026 - Jul 2026</span>
              </div>
              <ul className="mt-0.5 space-y-0.5 pl-4 text-[11.8px]">
                <li>
                  – Developed <strong>RESTful backend APIs</strong> using <strong>Node.js</strong>{' '}
                  and <strong>Express.js</strong> for core modules of the{' '}
                  <strong>Smart Campus Platform</strong>, including{' '}
                  <strong>attendance tracking</strong> and <strong>student data management</strong>.
                </li>
                <li>
                  – Contributed to <strong>MongoDB collection design</strong> and optimized queries
                  for <strong>efficient student data storage and retrieval</strong>.
                </li>
                <li>
                  – Implemented <strong>JWT authentication</strong> and{' '}
                  <strong>role-based access control</strong> to secure API endpoints and restrict
                  access by role.
                </li>
                <li>
                  – Structured the backend into modular{' '}
                  <strong>routes, controllers, and middleware</strong> for clear separation of
                  concerns.
                </li>
                <li>
                  – Added <strong>request validation</strong> and{' '}
                  <strong>centralized error handling</strong> to return consistent API responses and
                  improve reliability.
                </li>
                <li>
                  – Tested and debugged APIs using <strong>Postman</strong>, and used{' '}
                  <strong>Git</strong> and <strong>GitHub</strong> for version control and team
                  collaboration.
                </li>
              </ul>
            </div>
          </section>

          {/* PROJECTS */}
          <section className="mt-2.5">
            <h2
              style={{ fontVariant: 'small-caps' }}
              className="border-b border-black pb-0.5 text-[14px] font-bold tracking-wide text-black"
            >
              Projects
            </h2>

            {/* ShopForge */}
            <div className="mt-1">
              <div className="flex items-baseline justify-between gap-2">
                <p>
                  • <strong>ShopForge: Full-Stack E-Commerce Platform</strong> |{' '}
                  <em>MERN stack, Razorpay, Tailwind CSS</em>
                </p>
                <span className="shrink-0 text-[11.5px]">
                  <em>2026</em> |{' '}
                  <a
                    href="https://github.com/Nitish-kumar-01/CartNest"
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold text-[#0000EE] hover:underline"
                  >
                    Github
                  </a>
                </span>
              </div>
              <ul className="mt-0.5 space-y-0.5 pl-4 text-[11.8px]">
                <li>
                  – Built a full-stack <strong>MERN e-commerce platform</strong> with product
                  catalog, <strong>cart</strong>, <strong>order management</strong>, and{' '}
                  <strong>Razorpay payments</strong> secured through{' '}
                  <strong>HMAC signature verification</strong>.
                </li>
                <li>
                  – Secured the APIs with <strong>JWT</strong>,{' '}
                  <strong>role-based access control</strong>, <strong>rate limiting</strong>,{' '}
                  <strong>bcrypt</strong> hashing, and{' '}
                  <strong>NoSQL injection sanitization</strong>.
                </li>
                <li>
                  – Designed <strong>indexed MongoDB schemas</strong> and REST APIs for fast
                  product search; prevented <strong>overselling</strong> via{' '}
                  <strong>atomic updates</strong>.
                </li>
                <li>
                  – Integrated <strong>Multer</strong> and <strong>ImageKit</strong> for secure
                  cloud image uploads, and developed a fully <strong>responsive UI</strong> with{' '}
                  <strong>Tailwind CSS</strong>.
                </li>
                <li>
                  – Implemented protected routes and <strong>role-based UI rendering</strong> on
                  the <strong>React.js</strong> frontend for customer and admin user flows.
                </li>
              </ul>
            </div>

            {/* ChatVista */}
            <div className="mt-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <p>
                  • <strong>ChatVista: Real-Time Chat Application</strong> |{' '}
                  <em>React.js, Node.js, Socket.IO, MongoDB</em>
                </p>
                <span className="shrink-0 text-[11.5px]">
                  <em>2026</em> |{' '}
                  <a
                    href="https://github.com/Nitish-kumar-01/ChatVista"
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold text-[#0000EE] hover:underline"
                  >
                    Github
                  </a>
                </span>
              </div>
              <ul className="mt-0.5 space-y-0.5 pl-4 text-[11.8px]">
                <li>
                  – Built a real-time <strong>direct and group messaging</strong> application using{' '}
                  <strong>Socket.IO rooms</strong>, persisting chat history in{' '}
                  <strong>MongoDB</strong>.
                </li>
                <li>
                  – Implemented <strong>live typing indicators</strong> and{' '}
                  <strong>online/offline user presence</strong> via Socket.IO events, with
                  auto-clear after inactivity.
                </li>
                <li>
                  – Designed secure <strong>JWT authentication</strong> with <strong>bcrypt</strong>{' '}
                  password hashing, <strong>ImageKit</strong> profile uploads, and group{' '}
                  <strong>admin controls</strong>.
                </li>
                <li>
                  – Managed socket connection lifecycle and event cleanup for reliable real-time
                  messaging; deployed the web app on <strong>Vercel</strong>.
                </li>
              </ul>
            </div>

            {/* SchedViz */}
            <div className="mt-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <p>
                  • <strong>SchedViz: Process Scheduling Analyzer</strong> |{' '}
                  <em>C++, STL, Operating Systems, DP</em>
                </p>
                <span className="shrink-0 text-[11.5px]">
                  <em>Dec 2025</em> |{' '}
                  <a
                    href="https://github.com/Nitish-kumar-01/SchedViz-"
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold text-[#0000EE] hover:underline"
                  >
                    Github
                  </a>
                </span>
              </div>
              <ul className="mt-0.5 space-y-0.5 pl-4 text-[11.8px]">
                <li>
                  – Developed a console-based <strong>C++ OS simulator</strong> implementing CPU
                  scheduling algorithms: <strong>FCFS, SJF, and Round Robin</strong>.
                </li>
                <li>
                  – Implemented <strong>Priority Aging</strong> to prevent process starvation and
                  developed a <strong>DP-based Multi-Core Scheduling Optimizer</strong>.
                </li>
                <li>
                  – Built a text-based UI with <strong>ASCII Gantt charts</strong> and tables
                  comparing <strong>waiting time (AWT)</strong> and{' '}
                  <strong>turnaround time (TAT)</strong>.
                </li>
                <li>
                  – Applied <strong>OOP principles</strong> and <strong>STL containers</strong> to
                  keep the scheduler modular and extensible for adding new algorithms.
                </li>
              </ul>
            </div>
          </section>

          {/* TECHNICAL SKILLS */}
          <section className="mt-2.5">
            <h2
              style={{ fontVariant: 'small-caps' }}
              className="border-b border-black pb-0.5 text-[14px] font-bold tracking-wide text-black"
            >
              Technical Skills
            </h2>
            <ul className="mt-1 space-y-0.5 text-[12px]">
              <li>
                • <strong>Programming Languages:</strong> C++, JavaScript, SQL, HTML, CSS
              </li>
              <li>
                • <strong>Tools and Frameworks:</strong> React.js, Node.js, Express.js, MongoDB,
                Mongoose, REST APIs, JWT, Socket.IO, WebSockets, Tailwind CSS, Razorpay, Multer,
                ImageKit, bcrypt, Postman, Git, GitHub, Docker, Redis, Vercel
              </li>
              <li>
                • <strong>Core CS Subjects:</strong> Operating Systems, DBMS, OOP, Data Structures
                and Algorithms, Computer Networks, System Design
              </li>
              <li>
                • <strong>Concepts:</strong> RESTful API Design, MVC Architecture, CRUD Operations,
                Authentication and Authorization, API Security, Database Indexing, Real-Time
                Communication, Dynamic Programming
              </li>
            </ul>
          </section>

          {/* POSITIONS OF RESPONSIBILITY */}
          <section className="mt-2.5">
            <h2
              style={{ fontVariant: 'small-caps' }}
              className="border-b border-black pb-0.5 text-[14px] font-bold tracking-wide text-black"
            >
              Positions of Responsibility
            </h2>
            <div className="mt-1 space-y-1">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <p>
                    • <strong>Marketing Executive</strong>, Technex&apos;25, IIT (BHU) Varanasi.
                  </p>
                  <span className="shrink-0 text-[11.5px] italic">Jan 2025 - Mar 2025</span>
                </div>
                <p className="pl-4 text-[11.8px]">
                  – Managed <strong>event promotions</strong> and brand outreach, pitching to
                  companies via calls and securing <strong>sponsorships</strong> for the fest.
                </p>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <p>
                    • <strong>Event Executive</strong>, Kashi Yatra&apos;25, IIT (BHU) Varanasi
                  </p>
                  <span className="shrink-0 text-[11.5px] italic">Dec 2024 - Jan 2025</span>
                </div>
                <p className="pl-4 text-[11.8px]">
                  – Planned and executed multiple <strong>events</strong>, coordinating with
                  participants to ensure smooth flow and higher participation.
                </p>
              </div>
            </div>
          </section>

          {/* ACHIEVEMENTS */}
          <section className="mt-2.5">
            <h2
              style={{ fontVariant: 'small-caps' }}
              className="border-b border-black pb-0.5 text-[14px] font-bold tracking-wide text-black"
            >
              Achievements
            </h2>
            <ul className="mt-1 space-y-0.5 text-[12px]">
              <li className="flex items-baseline justify-between gap-2">
                <span>
                  • <strong>Flipkart GRID 8.0</strong>, Semifinalist in national-level Software
                  Development competition (1.65 lakh+ participants)
                </span>
                <span className="shrink-0 text-[11.5px] italic">2026</span>
              </li>
              <li className="flex items-baseline justify-between gap-2">
                <span>
                  • <strong>Knight</strong> on LeetCode (Max: <strong>1980</strong>) |{' '}
                  <strong>Expert</strong> on Codeforces (Max: <strong>1646</strong>) |{' '}
                  <strong>4 Star</strong> on CodeChef (Max: <strong>1842</strong>)
                </span>
                <span className="shrink-0 text-[11.5px] italic">2026</span>
              </li>
              <li className="flex items-baseline justify-between gap-2">
                <span>
                  • <strong>Codeforces Contest Rank</strong>, Global Rank 1058 in Round 1107 (Div.
                  3) among 25,000+ participants
                </span>
                <span className="shrink-0 text-[11.5px] italic">2026</span>
              </li>
              <li className="flex items-baseline justify-between gap-2">
                <span>
                  • <strong>CodeChef Contest Ranks</strong>, Global Rank 108 in Starters 247 |
                  Global Rank 124 in Starters 245
                </span>
                <span className="shrink-0 text-[11.5px] italic">2026</span>
              </li>
              <li className="flex items-baseline justify-between gap-2">
                <span>
                  • <strong>LeetCode Contest Ranks</strong>, Global Rank 655, 840 in Weekly Contests
                  510, 513 (25,000+ participants)
                </span>
                <span className="shrink-0 text-[11.5px] italic">2026</span>
              </li>
            </ul>
          </section>
        </article>
      </div>
    </main>
  );
}
