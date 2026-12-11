// ─────────────────────────────────────────────────────────────
//  English / French.
//  English pages live at /, French pages at /fr/. Components read
//  the language from the page URL, so they need no extra props.
//  Content (projects, decisions, …) lives in data/profile.ts and
//  data/profile.fr.ts; interface words (buttons, labels) live here.
// ─────────────────────────────────────────────────────────────
import * as en from './data/profile';
import * as fr from './data/profile.fr';

export type Lang = 'en' | 'fr';

export const getLang = (url: URL): Lang => (url.pathname === '/fr' || url.pathname.startsWith('/fr/') ? 'fr' : 'en');

export const content = (lang: Lang) => (lang === 'fr' ? fr : en);

/** Prefix a site path ("/", "/#about", "/work/sehaty") with the language root. */
export const localize = (lang: Lang, path: string) => (lang === 'fr' ? `/fr${path}` : path);

/** The same page in the other language. */
export const switchPath = (url: URL): string => {
  const p = url.pathname;
  if (getLang(url) === 'fr') return p.replace(/^\/fr(?=\/|$)/, '') || '/';
  return `/fr${p}`;
};

const NB = ' '; // French puts a non-breaking space before : ? !

export const ui = {
  en: {
    skip: 'Skip to content',
    nav: { label: 'Sections', about: 'About', sehaty: 'Sehaty', devops: 'DevOps', projects: 'Projects', stack: 'Stack', contact: 'Contact' },
    theme: 'Switch between light and dark',
    language: 'Language',
    side: {
      profile: 'Profile',
      portrait: 'Portrait of',
      viewResume: 'View resume',
      details: 'Contact details',
      basedIn: 'Based in',
      stack: 'Tech stack',
      education: 'Education',
      to: 'to',
      languages: 'Languages',
    },
    about: { tag: 'About me', email: 'Email me', readSehaty: 'Read the Sehaty case', whatIDo: 'What I do' },
    summary: { tag: 'Summary' },
    flagship: {
      tag: 'Software engineering project',
      title: 'Sehaty, a clinic operations platform',
      role: 'My role',
      team: 'Team',
      teamValue: 'Five developers, 1337, 2026',
      stack: 'Stack',
      bookingCaption: 'Booking: the patient picks a slot and holds it for five minutes',
      dashboardCaption: 'Dashboard: a request waiting for reception review',
      star: { situation: 'Situation', task: 'Task', action: 'Action', result: 'Result' },
      readCase: 'Read the full case study',
      code: 'Code on GitHub',
    },
    ws: {
      title: 'Four workspaces, one booking',
      text: 'Every visit is one booking moving through these steps. Pick a workspace to see which steps it moves.',
      label: 'Workspace',
      steps: (role: string) => `Booking steps, highlighted where ${role} acts`,
      movedBy: (role: string) => ` (moved by ${role})`,
      other: 'Other outcomes',
      mine: 'My part',
      team: 'Team',
      builtBy: 'Built by',
      states: {
        DRAFT: 'Draft', SUBMITTED: 'Submitted', IN_REVIEW: 'In review', APPROVED: 'Approved', IN_QUEUE: 'In queue',
        IN_PROGRESS: 'In consultation', DONE: 'Done', REJECTED: 'Rejected', CANCELLED: 'Cancelled',
      } as Record<string, string>,
    },
    devops: {
      tag: 'DevOps project',
      title: 'Inception: infrastructure in containers',
      numbers: 'Inception in numbers',
      flow: 'One request, end to end',
      path: [
        { name: 'Browser', port: 'HTTPS', note: 'the only way in' },
        { name: 'NGINX', port: ':443', note: 'TLS 1.2 / 1.3' },
        { name: 'PHP-FPM', port: ':9000', note: 'FastCGI, internal' },
        { name: 'MariaDB', port: ':3306', note: 'internal, hardened' },
        { name: 'Volume', port: 'disk', note: 'survives rebuilds' },
      ],
      readCase: 'Read the DevOps case study',
      code: 'Code on GitHub',
    },
    projects: { tag: 'More projects', title: 'Shells, sockets and servers, close to the system', all: 'View all on GitHub', source: 'View source', private: 'Private repository' },
    tech: { tag: 'Technologies', title: 'The tools behind this work' },
    contact: {
      label: "Let's connect",
      title: "Hiring an intern? Let's talk.",
      text: 'Write to me about an internship, a project, or how Sehaty or Inception was built.',
      resume: 'View resume',
    },
    resume: {
      title: 'Resume',
      language: 'Resume language',
      close: 'Close the resume',
      ask: 'Want a copy? Download the PDF to keep or share it.',
      download: 'Download PDF',
      later: 'Not now',
    },
    arch: {
      label: 'Sehaty architecture, from the browser down to the data stores',
      caption: 'Requests travel top to bottom. In green: the module I owned.',
    },
  },
  fr: {
    skip: 'Aller au contenu',
    nav: { label: 'Sections', about: 'À propos', sehaty: 'Sehaty', devops: 'DevOps', projects: 'Projets', stack: 'Compétences', contact: 'Contact' },
    theme: 'Basculer entre le thème clair et le thème sombre',
    language: 'Langue',
    side: {
      profile: 'Profil',
      portrait: 'Portrait de',
      viewResume: 'Voir le CV',
      details: 'Coordonnées',
      basedIn: 'Basé à',
      stack: 'Stack technique',
      education: 'Formation',
      to: 'à',
      languages: 'Langues',
    },
    about: { tag: 'À propos', email: "M'écrire", readSehaty: 'Lire le cas Sehaty', whatIDo: 'Ce que je fais' },
    summary: { tag: 'Résumé' },
    flagship: {
      tag: "Projet d'ingénierie logicielle",
      title: 'Sehaty, une plateforme de gestion de clinique',
      role: 'Mon rôle',
      team: 'Équipe',
      teamValue: 'Cinq développeurs, 1337, 2026',
      stack: 'Stack',
      bookingCaption: 'Réservation : le patient choisit un créneau et le bloque pendant cinq minutes',
      dashboardCaption: "Tableau de bord : une demande en attente de revue par l'accueil",
      star: { situation: 'Situation', task: 'Tâche', action: 'Action', result: 'Résultat' },
      readCase: "Lire l'étude de cas complète",
      code: 'Code sur GitHub',
    },
    ws: {
      title: 'Quatre espaces, une réservation',
      text: 'Chaque visite est une réservation qui passe par ces étapes. Choisissez un espace pour voir quelles étapes il fait avancer.',
      label: 'Espace',
      steps: (role: string) => `Étapes de la réservation, en surbrillance là où intervient l'espace ${role}`,
      movedBy: (role: string) => ` (avancée par l'espace ${role})`,
      other: 'Autres issues',
      mine: 'Ma part',
      team: 'Équipe',
      builtBy: 'Réalisé par',
      states: {
        DRAFT: 'Brouillon', SUBMITTED: 'Soumise', IN_REVIEW: 'En revue', APPROVED: 'Acceptée', IN_QUEUE: 'En file',
        IN_PROGRESS: 'En consultation', DONE: 'Terminée', REJECTED: 'Refusée', CANCELLED: 'Annulée',
      } as Record<string, string>,
    },
    devops: {
      tag: 'Projet DevOps',
      title: "Inception : l'infrastructure en conteneurs",
      numbers: 'Inception en chiffres',
      flow: 'Une requête, de bout en bout',
      path: [
        { name: 'Navigateur', port: 'HTTPS', note: 'la seule entrée' },
        { name: 'NGINX', port: ':443', note: 'TLS 1.2 / 1.3' },
        { name: 'PHP-FPM', port: ':9000', note: 'FastCGI, interne' },
        { name: 'MariaDB', port: ':3306', note: 'interne, durcie' },
        { name: 'Volume', port: 'disque', note: 'survit aux reconstructions' },
      ],
      readCase: "Lire l'étude de cas DevOps",
      code: 'Code sur GitHub',
    },
    projects: { tag: 'Autres projets', title: 'Shells, sockets et serveurs, au plus près du système', all: 'Tout voir sur GitHub', source: 'Voir le code', private: 'Dépôt privé' },
    tech: { tag: 'Technologies', title: 'Les outils derrière ce travail' },
    contact: {
      label: 'Restons en contact',
      title: `Vous recrutez un stagiaire${NB}? Parlons-en.`,
      text: 'Écrivez-moi pour un stage, un projet, ou pour savoir comment Sehaty ou Inception ont été construits.',
      resume: 'Voir le CV',
    },
    resume: {
      title: 'CV',
      language: 'Langue du CV',
      close: 'Fermer le CV',
      ask: `Besoin d'une copie${NB}? Téléchargez le PDF pour le garder ou le partager.`,
      download: 'Télécharger le PDF',
      later: 'Plus tard',
    },
    arch: {
      label: "Architecture de Sehaty, du navigateur jusqu'aux bases de données",
      caption: 'Les requêtes vont de haut en bas. En vert : le module que je portais.',
    },
  },
} satisfies Record<Lang, unknown>;

export const t = (lang: Lang) => ui[lang];
