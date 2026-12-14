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
    <main id="main-content" className="py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-ink"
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
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-cyan-400"
          >
            <Printer className="h-4 w-4" />
            <span>Print / Save as PDF</span>
          </button>
        </div>

        {/* Exact IIT (BHU) Academic Resume Layout Matching Uploaded PDF */}
        <article
          style={{ fontFamily: "Georgia, 'Times New Roman', Times, serif" }}
          className="rounded-xl border border-line bg-white p-6 text-[13px] leading-[1.35] text-black shadow-xl sm:p-10 print:rounded-none print:border-0 print:p-0 print:shadow-none"
        >
          {/* Header */}
          <header className="flex flex-col justify-between gap-3 pb-2 sm:flex-row sm:items-start">
            <div className="flex items-center gap-3.5">
              {/* IIT (BHU) Crest Emblem */}
              <div
                aria-hidden="true"
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-[#7A1C24] bg-[#FDF8F8] text-center"
              >
                <div className="leading-none">
                  <div className="text-[8px] font-bold tracking-tight text-[#7A1C24]">IIT (BHU)</div>
                  <div className="my-0.5 text-[10px] font-extrabold text-[#7A1C24]">ॐ</div>
                  <div className="text-[6.5px] font-semibold text-[#7A1C24]">VARANASI</div>
                </div>
              </div>

              <div>
                <h1 className="text-[22px] font-bold leading-tight text-black">Nitish Kumar</h1>
                <p className="text-[13px] text-black">Bachelor of Technology</p>
                <p className="text-[13px] text-black">in Mining Engineering and Technology</p>
                <p className="text-[13px] text-black">
                  Indian Institute of Technology (BHU) Varanasi
                </p>
              </div>
            </div>

            <div className="text-[12.5px] leading-[1.45] text-black sm:text-right">
              <p>{identity.phone}</p>
              <p>{identity.email}</p>
              <p>
                <a
                  href={identity.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="italic text-black hover:underline"
                >
                  GitHub
                </a>
              </p>
              <p>
                <a
                  href={identity.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="italic text-black hover:underline"
                >
                  LinkedIn
                </a>
              </p>
            </div>
          </header>

          {/* EDUCATION */}
          <section className="mt-2.5">
            <h2 className="border-b border-black pb-0.5 text-[12.5px] font-bold uppercase tracking-wide text-black">
              EDUCATION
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
                    <td className="border border-black px-2 py-0.5">B.Tech</td>
                    <td className="border border-black px-2 py-0.5">
                      Indian Institute of Technology (BHU) Varanasi
                    </td>
                    <td className="border border-black px-2 py-0.5 text-center">-</td>
                    <td className="border border-black px-2 py-0.5 text-center">8.46</td>
                    <td className="border border-black px-2 py-0.5 text-center">2023-2027</td>
                  </tr>
                  <tr>
                    <td className="border border-black px-2 py-0.5">Senior Secondary</td>
                    <td className="border border-black px-2 py-0.5">Gaya College, Gaya</td>
                    <td className="border border-black px-2 py-0.5 text-center">BSEB</td>
                    <td className="border border-black px-2 py-0.5 text-center">85.80%</td>
                    <td className="border border-black px-2 py-0.5 text-center">2023</td>
                  </tr>
                  <tr>
                    <td className="border border-black px-2 py-0.5">Matriculation</td>
                    <td className="border border-black px-2 py-0.5">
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
          <section className="mt-3">
            <h2 className="border-b border-black pb-0.5 text-[12.5px] font-bold uppercase tracking-wide text-black">
              EXPERIENCE
            </h2>
            <div className="mt-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <p>
                  • <strong>Beckkon Systems</strong> | <em>Software Developer Intern</em>
                </p>
                <span className="shrink-0 italic">May 2026 - Jul 2026</span>
              </div>
              <ul className="mt-0.5 space-y-0.5 pl-4 text-[12px]">
                <li>
                  – Developed RESTful backend APIs using <strong>Node.js</strong> and{' '}
                  <strong>Express.js</strong> for core modules of the{' '}
                  <strong>Smart Campus Platform</strong>, including attendance tracking and student
                  data management.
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
          <section className="mt-3">
            <h2 className="border-b border-black pb-0.5 text-[12.5px] font-bold uppercase tracking-wide text-black">
              PROJECTS
            </h2>

            {/* ShopForge */}
            <div className="mt-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <p>
                  • <strong>ShopForge: Full-Stack E-Commerce Platform</strong> |{' '}
                  <em>MERN stack, Razorpay, Tailwind CSS</em>
                </p>
                <span className="shrink-0 italic">2026</span>
              </div>
              <ul className="mt-0.5 space-y-0.5 pl-4 text-[12px]">
                <li>
                  – Built a full-stack MERN e-commerce platform with product catalog,{' '}
                  <strong>cart, order management, and Razorpay payments</strong> secured through{' '}
                  <strong>HMAC signature verification</strong>.
                </li>
                <li>
                  – Secured the APIs with <strong>JWT, role-based access control</strong>, rate
                  limiting, bcrypt hashing, and <strong>NoSQL injection sanitization</strong>.
                </li>
                <li>
                  – Designed <strong>indexed MongoDB schemas</strong> and REST APIs for fast
                  product search; prevented overselling via <strong>atomic updates</strong>.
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
            <div className="mt-2">
              <div className="flex items-baseline justify-between gap-2">
                <p>
                  • <strong>ChatVista: Real-Time Chat Application</strong> |{' '}
                  <em>React.js, Node.js, Socket.IO, MongoDB</em>
                </p>
                <span className="shrink-0 italic">2026</span>
              </div>
              <ul className="mt-0.5 space-y-0.5 pl-4 text-[12px]">
                <li>
                  – Built a real-time <strong>direct and group messaging</strong> application using{' '}
                  <strong>Socket.IO rooms</strong>, persisting chat history in{' '}
                  <strong>MongoDB</strong>.
                </li>
                <li>
                  – Implemented <strong>live typing indicators</strong> and online/offline user
                  presence via Socket.IO events, with auto-clear after inactivity.
                </li>
                <li>
                  – Designed secure <strong>JWT authentication</strong> with <strong>bcrypt</strong>{' '}
                  password hashing, ImageKit profile uploads, and <strong>group admin controls</strong>.
                </li>
                <li>
                  – Managed socket connection lifecycle and event cleanup for reliable real-time
                  messaging; deployed the web app on <strong>Vercel</strong>.
                </li>
              </ul>
            </div>

            {/* SchedViz */}
            <div className="mt-2">
              <div className="flex items-baseline justify-between gap-2">
                <p>
                  • <strong>SchedViz: Process Scheduling Analyzer</strong> |{' '}
                  <em>C++, STL, Operating Systems, DP</em>
                </p>
                <span className="shrink-0 italic">Dec 2025</span>
              </div>
              <ul className="mt-0.5 space-y-0.5 pl-4 text-[12px]">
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
          <section className="mt-3">
            <h2 className="border-b border-black pb-0.5 text-[12.5px] font-bold uppercase tracking-wide text-black">
              TECHNICAL SKILLS
            </h2>
            <ul className="mt-1.5 space-y-0.5 text-[12px]">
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
          <section className="mt-3">
            <h2 className="border-b border-black pb-0.5 text-[12.5px] font-bold uppercase tracking-wide text-black">
              POSITIONS OF RESPONSIBILITY
            </h2>
            <div className="mt-1.5 space-y-1.5">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <p>
                    • <strong>Marketing Executive</strong>, Technex&apos;25, IIT (BHU) Varanasi.
                  </p>
                  <span className="shrink-0 italic">Jan 2025 - Mar 2025</span>
                </div>
                <p className="pl-4 text-[12px]">
                  – Managed <strong>event promotions</strong> and brand outreach, pitching to
                  companies via calls and securing <strong>sponsorships</strong> for the fest.
                </p>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <p>
                    • <strong>Event Executive</strong>, Kashi Yatra&apos;25, IIT (BHU) Varanasi
                  </p>
                  <span className="shrink-0 italic">Dec 2024 - Jan 2025</span>
                </div>
                <p className="pl-4 text-[12px]">
                  – Planned and executed multiple <strong>events</strong>, coordinating with
                  participants to ensure smooth flow and higher participation.
                </p>
              </div>
            </div>
          </section>

          {/* ACHIEVEMENTS */}
          <section className="mt-3">
            <h2 className="border-b border-black pb-0.5 text-[12.5px] font-bold uppercase tracking-wide text-black">
              ACHIEVEMENTS
            </h2>
            <ul className="mt-1.5 space-y-0.5 text-[12px]">
              <li className="flex items-baseline justify-between gap-2">
                <span>
                  • <strong>Flipkart GRID 8.0</strong>, Semifinalist in national-level Software
                  Development competition (1.65 lakh+ participants)
                </span>
                <span className="shrink-0 italic">2026</span>
              </li>
              <li className="flex items-baseline justify-between gap-2">
                <span>
                  • <strong>Knight</strong> on LeetCode (<strong>Max: 1980</strong>) |{' '}
                  <strong>Expert</strong> on Codeforces (<strong>Max: 1646</strong>) |{' '}
                  <strong>4 Star</strong> on CodeChef (<strong>Max: 1842</strong>)
                </span>
                <span className="shrink-0 italic">2026</span>
              </li>
              <li className="flex items-baseline justify-between gap-2">
                <span>
                  • <strong>Codeforces Contest Rank</strong>, Global Rank 1058 in Round 1107 (Div.
                  3) among 25,000+ participants
                </span>
                <span className="shrink-0 italic">2026</span>
              </li>
              <li className="flex items-baseline justify-between gap-2">
                <span>
                  • <strong>CodeChef Contest Ranks</strong>, Global Rank 108 in Starters 247 |
                  Global Rank 124 in Starters 245
                </span>
                <span className="shrink-0 italic">2026</span>
              </li>
              <li className="flex items-baseline justify-between gap-2">
                <span>
                  • <strong>LeetCode Contest Ranks</strong>, Global Rank 655, 840 in Weekly Contests
                  510, 513 (25,000+ participants)
                </span>
                <span className="shrink-0 italic">2026</span>
              </li>
            </ul>
          </section>
        </article>
      </div>
    </main>
  );
}
