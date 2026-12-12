// ─────────────────────────────────────────────────────────────
//  All site content lives here. Edit this file to update the
//  site — no need to touch the components.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Abdelhak El Gadyry',
  firstName: 'Abdelhak',
  handle: 'gadyry',
  role: 'Software Engineer & DevOps',
  headline: 'You have a complex workflow. I design the system that runs it.',
  photo: '/me.webp',
  status: 'Open to full-stack & DevOps internships',
  sentence: 'Software engineer at 1337, open to a full-stack or DevOps internship.',
  intro:
    "I'm Abdelhak, a software engineering student at 1337 with a Licence in Mathematics and Computer Science. I'm looking for a full-stack or DevOps internship, where I can design and build systems that real people depend on, then deploy and keep them running.",
  tagline:
    'Software engineer who designs systems end to end: domain modeling, transactional backends with NestJS and PostgreSQL, React interfaces, and Docker deployments.',
  proof: [
    { value: '4', label: 'role-based workspaces in one product' },
    { value: '24', label: 'data models, 21 migrations' },
    { value: '~100', label: 'REST endpoints across 18 modules' },
    { value: '80+', label: 'commits as a core contributor' },
  ],
  location: 'Agadir, Morocco',
  campus: 'Studying at 1337 Khouribga',
  availability: 'Open to a full-stack or DevOps internship',
  email: 'abdoelgadiri@gmail.com',
  cv: '/Abdelhak_El_Gadyry_CV.pdf',
  cvFr: '/Abdelhak_El_Gadyry_CV_FR.pdf',
  links: {
    github: 'https://github.com/gadyry',
    linkedin: 'https://www.linkedin.com/in/abdelhak-elgadyry-5547b1224',
  },
  about: [
    'I am a software engineering student at 1337 Coding School (UM6P, 42 Network), and I hold a Licence in Mathematics and Computer Science from Ibn Zohr University.',
    '1337 has no teachers and no lectures. You learn by building projects and defending them in peer reviews. That taught me to read specifications carefully, question my own design, and understand what runs below the framework: processes, sockets, file descriptors and memory.',
    'Mathematics gave me the habit I use most as an engineer: define the states, define the rules between them, then prove the edge cases cannot break them.',
  ],
};

// "What I do" — capabilities, each backed by something on this page.
// "Where I am" — the facts a recruiter checks first.
export const where = {
  heading: 'Based in Agadir, Morocco',
  lead: 'I learned by building at 1337, where every project is reviewed by peers, not teachers.',
  rows: [
    { term: 'Open to', detail: 'A full-stack or DevOps internship' },
    { term: 'Studying', detail: '1337 Coding School, UM6P (42 Network), since 2024' },
    { term: 'Degree', detail: 'Licence in Mathematics and Computer Science, Ibn Zohr University, 2024' },
    { term: 'Before that', detail: 'Baccalaureate in Mathematical Sciences A, 2020' },
    { term: 'Languages', detail: 'Arabic (native), English and French (professional working proficiency)' },
  ],
};

export const services = [
  { title: 'Domain modeling', text: 'Real workflows turned into states, rules and a PostgreSQL schema.', tone: 'green' },
  { title: 'Backend & APIs', text: 'NestJS services with transactions, row locks and layered RBAC.', tone: 'cyan' },
  { title: 'Web apps', text: 'React and TypeScript interfaces, live over Socket.IO, in three languages.', tone: 'light' },
  { title: 'DevOps', text: 'Containers built from scratch, TLS at the edge, secrets out of images, one-command rebuilds.', tone: 'line' },
];

// "Summary" — the CV summary: how I go from a problem to a running system.
// Every proof line points to something real on this site.
export const summary = {
  heading: 'From the problem to production',
  text:
    "Software engineer with an architect's approach. I start from the problem, not the framework: who uses the system, what they need to get done, and which rules must never break. I turn that into a design that can be reviewed before any code exists, build it end to end, then deliver it with containers and an automated pipeline.",
  steps: [
    {
      title: 'Understand the problem',
      text: 'I map the people, their workflow and the rules first. On Sehaty, four roles change the same booking, so I started by defining its states and who is allowed to move it.',
      proof: { label: 'Sehaty: one booking lifecycle shared by 4 workspaces', href: '/work/sehaty' },
    },
    {
      title: 'Design the architecture',
      text: 'I draw the system before I code it: use case, sequence and activity diagrams, and the database schema. Writes that must succeed together run in one transaction, and access is checked by role and by clinic.',
      proof: { label: '41 UML sequence diagrams for booking and documents', href: '/work/sehaty' },
    },
    {
      title: 'Deliver and run it',
      text: 'Each service runs in its own container, behind one HTTPS entry point, with secrets kept out of the images. A pipeline builds and deploys on every push, so a release is a git push, not a manual step.',
      proof: { label: 'Inception: 8 containers behind NGINX on port 443', href: '/work/inception' },
      proof2: { label: 'This site: deployed by GitHub Actions', href: 'https://github.com/gadyry/gadyry.github.io/actions' },
    },
  ],
};

// "How I work" — the approach, step by step.
export const approach = [
  { step: 'Understand', text: 'Map who uses the system and what each person needs to get done.' },
  { step: 'Model', text: 'Write down the states, the rules between them and the data that supports them.' },
  { step: 'Break it', text: 'List the failure cases first: races, partial failures, missing permissions.' },
  { step: 'Build', text: 'Implement end to end, with the risky parts inside one transaction and covered by tests.' },
  { step: 'Ship', text: 'Containerize, put it behind TLS, and make it reproducible with one command.' },
];

// ─────────────────────────────────────────────────────────────
//  Flagship case study — also rendered at /work/sehaty
// ─────────────────────────────────────────────────────────────
export const sehaty = {
  name: 'Sehaty',
  arabic: 'صحتي',
  subtitle: 'Clinic operations platform: booking, review, queue, consultations and analytics',
  oneLiner:
    'One platform where patients book care, reception reviews and checks them in, doctors run consultations, and administrators run the clinic. Every role sees the same visit state, live.',
  problem:
    'A clinic visit involves four groups of people who usually work from phone calls, paper documents and separate tools. Patients do not know if their request was accepted or why it was refused. Reception re-checks documents by hand. Two patients can be given the same slot. Doctors do not see the queue until the patient is at the door.',
  solution:
    'We designed one system around a single booking lifecycle. Each role gets its own workspace on top of the same data, the same rules and the same real-time events, so a decision made in one workspace appears immediately in the others.',
  team: 'A team of five at 1337 (ft_transcendence, 2026).',
  myRole: 'Patient workspace owner, reception review co-builder',
  scale: [
    { value: '4', label: 'role-based workspaces' },
    { value: '24', label: 'Prisma models' },
    { value: '21', label: 'database migrations' },
    { value: '~100', label: 'REST endpoints' },
    { value: '18', label: 'NestJS modules' },
    { value: '3', label: 'languages, incl. Arabic RTL' },
  ],
  workspaces: [
    {
      role: 'Patient',
      moves: ['DRAFT', 'SUBMITTED', 'CANCELLED'],
      team: 'ael-gady (me), sojammal, obouftou, yaboukir',
      own: true,
      mine: 'I own it: dashboard, drafts, submission, appointments and documents, plus Find Care with sojammal',
      note: 'Creates the booking, holds a slot, attaches documents and submits it.',
      items: [
        'Search doctors and machines with filters, sorting and pagination',
        'Hold a slot for 5 minutes, attach documents, submit',
        'Track drafts, approvals and rejections with the reason',
        'Replace a document when reception asks for a correction',
        'Chat with reception and read published visit summaries',
      ],
    },
    {
      role: 'Reception',
      moves: ['IN_REVIEW', 'APPROVED', 'REJECTED', 'IN_QUEUE'],
      team: 'obouftou, ael-gady (me)',
      own: true,
      mine: 'I co-built the review flow: replaced documents return to reception, and rejection reasons reach the patient',
      note: 'Reviews the request and its documents, decides, then checks the patient in.',
      items: [
        'Review inbox: preview documents, approve, reject or request a correction',
        'Arrivals desk and patient check-in',
        'Live queues per resource',
        'Messaging with patients, scoped to each booking',
      ],
    },
    {
      role: 'Doctor',
      moves: ['IN_PROGRESS', 'DONE'],
      team: 'yaboukir, obouftou',
      own: false,
      mine: 'Built by teammates; the bookings I submit are what fills its queue',
      note: 'Calls the patient from the queue, runs the consultation and publishes the summary.',
      items: [
        'Schedule and live queue of assigned visits',
        'Call and start consultations',
        'Versioned consultation reports, finalized and published',
        'Private clinical notes kept separate from what the patient sees',
      ],
    },
    {
      role: 'Admin',
      moves: [],
      team: 'sojammal, adechaji, yaboukir',
      own: false,
      mine: 'Built by teammates; its analytics are fed by the booking events from my flows',
      note: 'Moves no booking. Decides what can be booked: schedules, slots, staff and permissions.',
      items: [
        'Clinic settings, staff membership and resources',
        'Weekly schedules converted into bookable slots',
        'Users, roles and permissions changed at runtime',
        'Analytics dashboard with live updates and CSV/JSON export',
      ],
    },
  ],
  layers: [
    { name: 'Client', parts: ['Patient', 'Reception', 'Doctor', 'Admin'], note: 'One React app, four workspaces chosen by role' },
    { name: 'Edge', parts: ['NGINX'], note: 'TLS termination, the only public entry, HTTPS and WSS' },
    {
      name: 'API',
      parts: ['Auth and RBAC', 'Clinics, schedules, slots', 'Booking and documents', 'Reception, queue, chat', 'Doctor', 'Notifications, analytics'],
      mine: 'Booking and documents',
      note: 'NestJS modules behind JwtAuthGuard, RolesGuard and PermissionsGuard',
    },
    { name: 'Events', parts: ['EventEmitter2', 'Socket.IO gateway'], note: 'Domain events, emitted after commit, pushed to the right rooms' },
    { name: 'Data', parts: ['PostgreSQL 16', 'MinIO'], note: 'Prisma with row locks; private buckets with signed URLs' },
  ] as { name: string; parts: string[]; mine?: string; note: string }[],
  flow: ['DRAFT', 'SUBMITTED', 'IN_REVIEW', 'APPROVED', 'IN_QUEUE', 'IN_PROGRESS', 'DONE'],
  flowSide: ['REJECTED', 'CANCELLED'],
  decisions: [
    {
      title: 'One state machine for the whole visit',
      short: 'Every workspace moves the booking through one lifecycle service.',
      problem: 'Four workspaces change the same booking. If each one updates the status its own way, the rules drift apart.',
      decision:
        'Every booking follows one lifecycle (DRAFT → … → DONE). Valid transitions are defined in one place, and every change goes through a single lifecycle service. Check-in updates the booking and the queue entry in the same transaction.',
    },
    {
      title: 'No double booking, even under concurrency',
      short: 'A five-minute hold, a row lock and one transaction per submission.',
      problem: 'Two patients can pick the same slot within the same second.',
      decision:
        'Picking a slot creates a 5-minute hold with a token; only a SHA-256 hash of the token is stored. Submission locks the booking row, validates the draft, files and hold, then confirms the slot and the booking in one transaction. A fixed lock order prevents deadlocks, and a job releases expired holds every minute.',
    },
    {
      title: 'Events only after commit',
      short: 'Notifications fire only for work the database actually kept.',
      problem: 'A notification sent for work that later rolls back tells users something false.',
      decision:
        'Inner transition methods return pending events instead of emitting them. Only the owner of the outer transaction emits, after commit. Notifications, analytics and socket updates all listen to those domain events.',
    },
    {
      title: 'Authorization in layers, failing closed',
      short: 'Token, role, permission and clinic membership, checked on every route and socket.',
      problem: 'A role on a token is not enough in a clinic: staff must belong to that clinic, and admins can revoke grants at any time.',
      decision:
        'Every protected route checks identity (JWT), then role, then database permissions, then clinic membership or ownership. Sockets re-check permissions before each personal event and remove users from rooms when their access changes. Clients never choose a room or send a user ID; the server derives both.',
    },
    {
      title: 'Medical documents stay private',
      short: 'Private buckets and short-lived signed URLs behind NGINX.',
      problem: 'Identity documents and referrals must never be publicly reachable, but reception needs to preview them quickly.',
      decision:
        'Files go to private MinIO buckets and are served through short-lived signed URLs behind NGINX. Required documents depend on the service (a machine booking also needs a referral). Uploads are validated by size and content on the server.',
    },
  ],
  myWork: {
    situation:
      'Booking and documents are the core of the product: every other workspace depends on what the patient submits.',
    task: 'I owned the patient workspace end to end, from the database writes to the interface, and built its review loop with the reception workspace.',
    actions: [
      'Built the booking submission so the booking and the slot change in one transaction: a failed submission can never commit only the slot.',
      'Added per-service document requirements and the correction loop: a replaced document goes back to reception review without restarting the booking.',
      'Built the patient dashboard, drafts, appointments and document views, with cancellation rules enforced on the server (no cancel less than 20 minutes before the appointment).',
      'Persisted and displayed rejection reasons, so patients know why a request was refused.',
      'Enforced patient booking permissions and wrote tests covering booking and document access after a permission is revoked.',
      'Translated the patient workspace into English, French and Arabic (RTL).',
      'Documented the booking and document flows in 41 UML sequence diagrams, from authentication to slot holds, uploads and review.',
      'Contributed to 9 of the 15 official modules: frameworks, real-time, ORM, notifications, search, file uploads, three languages, permissions and analytics.',
    ],
    result:
      'The patient booking flow and the document review loop work end to end with reception, in three languages, as part of a 15-module ft_transcendence submission.',
  },
  stack: ['NestJS 11', 'React', 'TypeScript', 'Prisma 5', 'PostgreSQL 16', 'Socket.IO', 'MinIO', 'Docker Compose', 'NGINX', 'Jest', 'Vitest', 'Playwright'],
  images: [
    { src: '/projects/sehaty-dashboard.png', width: 1440, height: 1934, alt: 'Sehaty patient dashboard showing a visit request under review' },
    { src: '/projects/sehaty-booking.png', width: 1440, height: 980, alt: 'Sehaty booking calendar with available time slots' },
  ],
  links: {
    code: 'https://github.com/onevilx/Sehaty',
    caseStudy: '/work/sehaty',
  },
};

export const projects = [
  {
    name: 'Inception',
    kind: 'DevOps, 1337 system administration',
    problem: 'A web stack installed directly on one server mixes services together, exposes too many ports and is hard to rebuild.',
    text: 'A multi-container platform with hand-written images: NGINX as the only HTTPS entry point, WordPress with PHP-FPM, MariaDB, Redis caching, FTP and cAdvisor monitoring, on an isolated network with persistent volumes.',
    stack: ['Docker Compose', 'NGINX', 'SSL/TLS', 'MariaDB', 'Redis'],
    link: 'https://github.com/gadyry/Ince-ption',
    caseStudy: '/work/inception',
  },
  {
    name: 'IRC Chat Server',
    kind: 'Networking, 1337 ft_irc, team of two',
    problem: 'Many clients must chat at the same time on a single thread, and one slow client must never block the others.',
    text: "A multi-client chat server in C++98 that implements the IRC protocol and works with standard IRC clients, using non-blocking sockets and poll()-based I/O multiplexing. For the bonus I designed and built MovieBot, a movie chatbot that lives in the chat: message it for a film recommendation, a film's details or a famous quote, from its own database of 122 movies and 393 quotes.",
    stack: ['C++98', 'TCP/IP', 'Unix sockets', 'poll()', 'IRC bot'],
    link: 'https://github.com/gadyry/ft_irc',
  },
  {
    name: 'Minishell',
    kind: 'Systems, Unix',
    problem: 'Reproduce how Bash runs pipelines, redirections and signals, without leaking file descriptors or leaving zombie processes.',
    text: 'A Bash-like shell in C with pipes, redirections, heredocs, environment variables and signal handling.',
    stack: ['C', 'fork / execve', 'pipes', 'signals'],
  },
];

export const skills = [
  { group: 'Backend', items: ['NestJS', 'Node.js', 'REST APIs', 'Prisma ORM', 'Socket.IO', 'JWT / RBAC'] },
  { group: 'Frontend', items: ['React', 'TypeScript', 'Vite', 'Tailwind', 'HTML / CSS', 'i18n & RTL', 'Responsive design'] },
  { group: 'Testing & CI/CD', items: ['Jest', 'Vitest', 'Playwright', 'GitHub Actions', 'Git', 'Pull requests', 'Code review'] },
  { group: 'Data', items: ['PostgreSQL', 'Transactions & locking', 'MariaDB', 'Redis', 'MinIO'] },
  { group: 'Architecture', items: ['Domain modeling', 'UML sequence diagrams', 'UML use case diagrams', 'UML activity diagrams', 'Database diagrams (ER)', 'State machines', 'Event-driven design', 'Access control'] },
  { group: 'DevOps', items: ['Docker', 'Docker Compose', 'Dockerfile', 'NGINX', 'TLS / OpenSSL', 'Docker secrets', 'cAdvisor', 'Make'] },
  { group: 'Systems & networking', items: ['Linux / Unix', 'Bash', 'SSH', 'TCP/IP', 'HTTP', 'Unix processes', 'Virtualization'] },
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'C', 'C++', 'SQL', 'Bash', 'Algorithms', 'Data structures', 'OOP'] },
  { group: 'AI tools', items: ['Claude Code', 'Codex'] },
];

export const education = [
  { school: '1337 Coding School — UM6P (42 Network)', degree: 'Software engineering curriculum', period: '2024 — Present' },
  { school: 'Ibn Zohr University', degree: 'Licence in Mathematics & Computer Science', period: '2020 — 2024' },
  { school: 'Baccalaureate', degree: 'Mathematical Sciences A', period: '2020' },
];

export const languages = ['Arabic — native', 'English — professional working proficiency', 'French — professional working proficiency'];

// ─────────────────────────────────────────────────────────────
//  DevOps case study — rendered at /work/inception
//  Every fact below comes from github.com/gadyry/Ince-ption
// ─────────────────────────────────────────────────────────────
export const inception = {
  name: 'Inception',
  subtitle: 'A containerized web infrastructure, built image by image',
  oneLiner:
    'Eight services, each in its own container built from my own Dockerfile, behind a single HTTPS entry point. Credentials live in Docker secrets, data survives rebuilds, and the whole stack comes up with one command.',
  context: '1337 system administration project, solo',
  problem:
    'A web stack installed directly on one server mixes everything together: services share libraries and users, many ports are open to the network, passwords sit in config files, and rebuilding the machine means doing it all again by hand.',
  solution:
    'I split the stack into one container per service, each built from Alpine 3.22 with a Dockerfile I wrote. Only NGINX is published on 443. Everything else talks over a private bridge network, reads credentials from Docker secrets, and keeps its data on volumes that outlive the containers.',
  numbers: [
    { value: '8', label: 'containers, every image built from my own Dockerfile' },
    { value: '1', label: 'HTTPS entry point (port 443, TLS 1.2 and 1.3 only)' },
    { value: '4', label: 'virtual hosts routed by NGINX' },
    { value: '6', label: 'credentials as Docker secrets, none in images' },
  ],
  layers: [
    { name: 'Client', parts: ['Browser :443', 'FTP client :21'], note: 'Nothing else on the host is reachable' },
    { name: 'Edge', parts: ['NGINX :443'], mine: 'NGINX :443', note: 'TLS 1.2/1.3 termination, 4 server blocks, self-signed cert made at first start' },
    { name: 'App', parts: ['WordPress + PHP-FPM :9000', 'Static site :80', 'Adminer :8080', 'cAdvisor :8080'], note: 'FastCGI to PHP-FPM, reverse proxy to the rest; ports exposed only inside the network' },
    { name: 'Data', parts: ['MariaDB :3306', 'Redis :6379'], note: 'Database and object cache, never published to the host' },
    { name: 'Storage', parts: ['wordpress_data', 'mariadb_data'], note: 'Bind-mounted volumes on the host; NGINX mounts the site read-only' },
  ],
  decisions: [
    {
      title: 'One door in: NGINX on 443',
      problem: 'Every published port is something an attacker can reach. A database or admin panel on the host network is a real risk.',
      decision:
        'Only NGINX is mapped to the host, on 443, with TLS 1.2 and 1.3 only. It routes four virtual hosts: FastCGI to PHP-FPM for WordPress, and a reverse proxy to the static site, Adminer and cAdvisor. MariaDB, Redis and PHP-FPM use expose, never ports, so they are reachable only on the bridge network.',
    },
    {
      title: 'Secrets, not environment variables',
      problem: 'Passwords in a Dockerfile or in environment variables end up in image layers, docker inspect output and logs.',
      decision:
        'Six credentials are declared as Docker secrets and mounted read-only at /run/secrets. The setup scripts read them at start-up. The Makefile generates the secret files and fclean deletes them, so they are never part of an image.',
    },
    {
      title: 'Images I wrote, from a pinned base',
      problem: 'Ready-made images hide what runs inside them, and a floating latest tag changes under you.',
      decision:
        'Every service is built from alpine:3.22 with my own Dockerfile: only the packages it needs, scripts copied with explicit permissions (--chmod), and one entrypoint per container.',
    },
    {
      title: 'Setup that is safe to run twice',
      problem: 'A container restarts at any time. A setup script that runs again can wipe a database or reinstall a site over real data.',
      decision:
        'Each entrypoint checks whether its work is already done (the MariaDB data directory, wp-config.php, the TLS certificate) and only initializes on first start. WordPress waits until MariaDB answers on 3306 before it installs anything.',
    },
    {
      title: 'The service is PID 1',
      problem: 'A daemon that forks into the background makes the container exit, and a shell left as PID 1 swallows stop signals.',
      decision:
        'Every script ends with exec and a foreground process (nginx with daemon off, php-fpm -F, mariadbd), so the service receives SIGTERM directly and docker stop shuts it down cleanly. restart: unless-stopped brings it back after a crash.',
    },
    {
      title: 'Least privilege inside the containers',
      problem: 'A default MariaDB install has anonymous users, remote root and a test database. Web files writable by the web server can be changed by an attacker.',
      decision:
        'MariaDB starts with a hardening script: anonymous users, remote root and the test database are removed, and the WordPress user gets rights on its own database only. PHP-FPM runs as nobody, files are set to 644 and folders to 755, and NGINX mounts the site read-only.',
    },
  ],
  runbook: [
    { cmd: 'make', text: 'Generate the secrets, build every image and start the stack' },
    { cmd: 'make ps', text: 'Show the running containers' },
    { cmd: 'make logs', text: 'Follow the logs of every service' },
    { cmd: 'make down', text: 'Stop the stack; volumes and data stay' },
    { cmd: 'make fclean', text: 'Remove images, volumes, network and secrets' },
    { cmd: 'make re', text: 'Rebuild everything from zero' },
  ],
  extras: [
    { title: 'Redis object cache', text: 'WordPress caches database queries in Redis, capped at 256 MB with LRU eviction.' },
    { title: 'FTP on the site volume', text: 'vsftpd shares the WordPress volume, with passive ports 30000 to 30009.' },
    { title: 'Monitoring with cAdvisor', text: 'Live CPU, memory and network usage of every container, behind its own HTTPS host.' },
    { title: 'Adminer', text: 'A database UI reachable only through NGINX and TLS, never on its own port.' },
  ],
  skills: ['Docker', 'Docker Compose', 'Dockerfile', 'Alpine Linux', 'NGINX', 'TLS / OpenSSL', 'FastCGI / PHP-FPM', 'Reverse proxy', 'MariaDB', 'Redis', 'vsftpd', 'cAdvisor', 'Docker secrets', 'Volumes', 'Bridge networks', 'Shell scripting', 'Make'],
  links: {
    code: 'https://github.com/gadyry/Ince-ption',
    caseStudy: '/work/inception',
  },
};
