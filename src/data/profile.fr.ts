// ─────────────────────────────────────────────────────────────
//  French version of the site content (shown under /fr/).
//  Same structure as profile.ts: when you change a fact there,
//  change it here too. TypeScript flags any missing field.
// ─────────────────────────────────────────────────────────────
import type * as EN from './profile';

export const profile: typeof EN.profile = {
  name: 'Abdelhak El Gadyry',
  firstName: 'Abdelhak',
  handle: 'gadyry',
  role: 'Ingénieur logiciel & DevOps',
  headline: 'Votre processus est complexe. Je conçois le système qui le fait tourner.',
  photo: '/me.webp',
  status: 'Ouvert aux stages full-stack & DevOps',
  sentence: 'Ingénieur logiciel à 1337, ouvert à un stage full-stack ou DevOps.',
  intro:
    "Je suis Abdelhak, étudiant en ingénierie logicielle à 1337, titulaire d'une Licence en Mathématiques et Informatique. Je cherche un stage full-stack ou DevOps, pour concevoir et construire des systèmes sur lesquels de vraies personnes comptent, puis les déployer et les faire tourner.",
  tagline:
    'Ingénieur logiciel qui conçoit des systèmes de bout en bout : modélisation métier, backends transactionnels avec NestJS et PostgreSQL, interfaces React et déploiements Docker.',
  proof: [
    { value: '4', label: 'espaces par rôle dans un seul produit' },
    { value: '24', label: 'modèles de données, 21 migrations' },
    { value: '~100', label: 'endpoints REST répartis sur 18 modules' },
    { value: '80+', label: 'commits comme contributeur principal' },
  ],
  location: 'Agadir, Maroc',
  campus: 'Étudiant à 1337 Khouribga',
  availability: 'Ouvert à un stage full-stack ou DevOps',
  email: 'abdoelgadiri@gmail.com',
  cv: '/Abdelhak_El_Gadyry_CV.pdf',
  cvFr: '/Abdelhak_El_Gadyry_CV_FR.pdf',
  links: {
    github: 'https://github.com/gadyry',
    linkedin: 'https://www.linkedin.com/in/abdelhak-elgadyry-5547b1224',
  },
  about: [
    "Je suis étudiant en ingénierie logicielle à 1337 Coding School (UM6P, 42 Network) et titulaire d'une Licence en Mathématiques et Informatique de l'Université Ibn Zohr.",
    "À 1337, il n'y a ni professeurs ni cours magistraux. On apprend en construisant des projets et en les défendant devant ses pairs. Cela m'a appris à lire une spécification avec attention, à remettre en question ma propre conception et à comprendre ce qui tourne sous le framework : processus, sockets, descripteurs de fichiers et mémoire.",
    "Les mathématiques m'ont donné l'habitude qui me sert le plus en ingénierie : définir les états, définir les règles entre eux, puis prouver que les cas limites ne peuvent pas les casser.",
  ],
};

export const where: typeof EN.where = {
  heading: 'Basé à Agadir, Maroc',
  lead: "J'ai appris en construisant à 1337, où chaque projet est évalué par les pairs, pas par des professeurs.",
  rows: [
    { term: 'Ouvert à', detail: 'Un stage full-stack ou DevOps' },
    { term: 'Études', detail: '1337 Coding School, UM6P (42 Network), depuis 2024' },
    { term: 'Diplôme', detail: 'Licence en Mathématiques et Informatique, Université Ibn Zohr, 2024' },
    { term: 'Avant cela', detail: 'Baccalauréat Sciences Mathématiques A, 2020' },
    { term: 'Langues', detail: 'Arabe (langue maternelle), anglais et français (compétence professionnelle)' },
  ],
};

export const services: typeof EN.services = [
  { title: 'Modélisation métier', text: 'Des processus réels traduits en états, en règles et en schéma PostgreSQL.', tone: 'green' },
  { title: 'Backend & API', text: 'Services NestJS avec transactions, verrous de ligne et RBAC en couches.', tone: 'cyan' },
  { title: 'Applications web', text: 'Interfaces React et TypeScript, en temps réel via Socket.IO, en trois langues.', tone: 'light' },
  { title: 'DevOps', text: 'Conteneurs construits de zéro, TLS en entrée, secrets hors des images, reconstruction en une commande.', tone: 'line' },
];

export const summary: typeof EN.summary = {
  heading: 'Du problème à la production',
  text:
    "Ingénieur logiciel avec une approche d'architecte. Je pars du problème, pas du framework : qui utilise le système, ce qu'il doit accomplir, et quelles règles ne doivent jamais être enfreintes. J'en tire une conception que l'on peut relire avant d'écrire la moindre ligne de code, je la construis de bout en bout, puis je la livre avec des conteneurs et un pipeline automatisé.",
  steps: [
    {
      title: 'Comprendre le problème',
      text: "Je commence par cartographier les personnes, leur processus et les règles. Sur Sehaty, quatre rôles modifient la même réservation : j'ai donc d'abord défini ses états et qui a le droit de la faire avancer.",
      proof: { label: 'Sehaty : un cycle de vie de réservation partagé par 4 espaces', href: '/fr/work/sehaty' },
    },
    {
      title: "Concevoir l'architecture",
      text: "Je dessine le système avant de le coder : diagrammes de cas d'utilisation, de séquence et d'activité, et schéma de base de données. Les écritures qui doivent réussir ensemble s'exécutent dans une seule transaction, et l'accès est vérifié par rôle et par clinique.",
      proof: { label: '41 diagrammes de séquence UML pour la réservation et les documents', href: '/fr/work/sehaty' },
    },
    {
      title: 'Livrer et exploiter',
      text: "Chaque service tourne dans son propre conteneur, derrière un seul point d'entrée HTTPS, avec les secrets tenus hors des images. Un pipeline construit et déploie à chaque push : une mise en production, c'est un git push, pas une étape manuelle.",
      proof: { label: 'Inception : 8 conteneurs derrière NGINX sur le port 443', href: '/fr/work/inception' },
      proof2: { label: 'Ce site : déployé par GitHub Actions', href: 'https://github.com/gadyry/gadyry.github.io/actions' },
    },
  ],
};

export const approach: typeof EN.approach = [
  { step: 'Comprendre', text: 'Identifier qui utilise le système et ce que chacun doit accomplir.' },
  { step: 'Modéliser', text: 'Écrire les états, les règles entre eux et les données qui les portent.' },
  { step: 'Casser', text: "Lister d'abord les cas d'échec : concurrence, échecs partiels, permissions manquantes." },
  { step: 'Construire', text: 'Implémenter de bout en bout, avec les parties risquées dans une seule transaction et couvertes par des tests.' },
  { step: 'Livrer', text: 'Conteneuriser, placer derrière TLS et rendre le tout reproductible en une commande.' },
];

export const sehaty: typeof EN.sehaty = {
  name: 'Sehaty',
  arabic: 'صحتي',
  subtitle: "Plateforme de gestion de clinique : réservation, revue, file d'attente, consultations et statistiques",
  oneLiner:
    "Une seule plateforme où les patients réservent leurs soins, l'accueil vérifie les demandes et enregistre les arrivées, les médecins mènent les consultations et les administrateurs gèrent la clinique. Chaque rôle voit le même état de la visite, en temps réel.",
  problem:
    "Une visite en clinique implique quatre groupes de personnes qui travaillent souvent avec des appels téléphoniques, des documents papier et des outils séparés. Les patients ne savent pas si leur demande a été acceptée, ni pourquoi elle a été refusée. L'accueil revérifie les documents à la main. Deux patients peuvent recevoir le même créneau. Les médecins ne voient la file d'attente qu'une fois le patient à la porte.",
  solution:
    "Nous avons conçu un seul système autour d'un cycle de vie unique de la réservation. Chaque rôle dispose de son propre espace, construit sur les mêmes données, les mêmes règles et les mêmes événements temps réel : une décision prise dans un espace apparaît immédiatement dans les autres.",
  team: 'Une équipe de cinq à 1337 (ft_transcendence, 2026).',
  myRole: "Responsable de l'espace patient, co-auteur de la revue côté accueil",
  scale: [
    { value: '4', label: 'espaces par rôle' },
    { value: '24', label: 'modèles Prisma' },
    { value: '21', label: 'migrations de base de données' },
    { value: '~100', label: 'endpoints REST' },
    { value: '18', label: 'modules NestJS' },
    { value: '3', label: "langues, dont l'arabe (RTL)" },
  ],
  workspaces: [
    {
      role: 'Patient',
      moves: ['DRAFT', 'SUBMITTED', 'CANCELLED'],
      team: 'ael-gady (moi), sojammal, obouftou, yaboukir',
      own: true,
      mine: 'Je le porte : tableau de bord, brouillons, soumission, rendez-vous et documents, plus la recherche de soins avec sojammal',
      note: 'Crée la réservation, bloque un créneau, joint les documents et la soumet.',
      items: [
        'Rechercher médecins et machines avec filtres, tri et pagination',
        'Bloquer un créneau 5 minutes, joindre des documents, soumettre',
        'Suivre brouillons, acceptations et refus avec leur motif',
        "Remplacer un document quand l'accueil demande une correction",
        "Discuter avec l'accueil et lire les comptes rendus de visite publiés",
      ],
    },
    {
      role: 'Accueil',
      moves: ['IN_REVIEW', 'APPROVED', 'REJECTED', 'IN_QUEUE'],
      team: 'obouftou, ael-gady (moi)',
      own: true,
      mine: "J'ai co-construit le flux de revue : les documents remplacés reviennent à l'accueil, et le motif de refus parvient au patient",
      note: "Examine la demande et ses documents, décide, puis enregistre l'arrivée du patient.",
      items: [
        'Boîte de revue : prévisualiser les documents, accepter, refuser ou demander une correction',
        'Bureau des arrivées et enregistrement des patients',
        "Files d'attente en direct par ressource",
        'Messagerie avec les patients, liée à chaque réservation',
      ],
    },
    {
      role: 'Médecin',
      moves: ['IN_PROGRESS', 'DONE'],
      team: 'yaboukir, obouftou',
      own: false,
      mine: 'Réalisé par mes coéquipiers ; ce sont les réservations que je soumets qui remplissent sa file',
      note: 'Appelle le patient depuis la file, mène la consultation et publie le compte rendu.',
      items: [
        "Planning et file d'attente en direct des visites assignées",
        'Appeler et démarrer les consultations',
        'Comptes rendus de consultation versionnés, finalisés puis publiés',
        'Notes cliniques privées, séparées de ce que voit le patient',
      ],
    },
    {
      role: 'Admin',
      moves: [],
      team: 'sojammal, adechaji, yaboukir',
      own: false,
      mine: 'Réalisé par mes coéquipiers ; ses statistiques sont alimentées par les événements de réservation de mes flux',
      note: 'Ne fait avancer aucune réservation. Décide de ce qui peut être réservé : plannings, créneaux, personnel et permissions.',
      items: [
        'Paramètres de la clinique, personnel et ressources',
        'Plannings hebdomadaires convertis en créneaux réservables',
        'Utilisateurs, rôles et permissions modifiables à chaud',
        'Tableau de bord statistique en temps réel avec export CSV/JSON',
      ],
    },
  ],
  layers: [
    { name: 'Client', parts: ['Patient', 'Accueil', 'Médecin', 'Admin'], note: 'Une seule application React, quatre espaces choisis selon le rôle' },
    { name: 'Entrée', parts: ['NGINX'], note: "Terminaison TLS, unique point d'entrée public, HTTPS et WSS" },
    {
      name: 'API',
      parts: ['Auth et RBAC', 'Cliniques, plannings, créneaux', 'Réservation et documents', 'Accueil, file, messagerie', 'Médecin', 'Notifications, statistiques'],
      mine: 'Réservation et documents',
      note: 'Modules NestJS derrière JwtAuthGuard, RolesGuard et PermissionsGuard',
    },
    { name: 'Événements', parts: ['EventEmitter2', 'Passerelle Socket.IO'], note: 'Événements de domaine, émis après le commit, envoyés aux bons salons' },
    { name: 'Données', parts: ['PostgreSQL 16', 'MinIO'], note: 'Prisma avec verrous de ligne ; buckets privés avec URL signées' },
  ],
  flow: ['DRAFT', 'SUBMITTED', 'IN_REVIEW', 'APPROVED', 'IN_QUEUE', 'IN_PROGRESS', 'DONE'],
  flowSide: ['REJECTED', 'CANCELLED'],
  decisions: [
    {
      title: 'Une seule machine à états pour toute la visite',
      short: 'Chaque espace fait avancer la réservation via un seul service de cycle de vie.',
      problem: 'Quatre espaces modifient la même réservation. Si chacun met à jour le statut à sa façon, les règles divergent.',
      decision:
        "Chaque réservation suit un seul cycle de vie (DRAFT → … → DONE). Les transitions valides sont définies à un seul endroit, et chaque changement passe par un unique service de cycle de vie. L'enregistrement de l'arrivée met à jour la réservation et l'entrée de file d'attente dans la même transaction.",
    },
    {
      title: 'Aucune double réservation, même en concurrence',
      short: 'Un blocage de cinq minutes, un verrou de ligne et une transaction par soumission.',
      problem: 'Deux patients peuvent choisir le même créneau dans la même seconde.',
      decision:
        "Choisir un créneau crée un blocage de 5 minutes associé à un jeton ; seul un hachage SHA-256 du jeton est stocké. La soumission verrouille la ligne de la réservation, valide le brouillon, les fichiers et le blocage, puis confirme le créneau et la réservation dans une seule transaction. Un ordre de verrouillage fixe évite les interblocages, et une tâche libère les blocages expirés chaque minute.",
    },
    {
      title: 'Des événements seulement après le commit',
      short: 'Les notifications ne partent que pour ce que la base a réellement enregistré.',
      problem: 'Une notification envoyée pour une opération finalement annulée (rollback) annonce aux utilisateurs quelque chose de faux.',
      decision:
        "Les méthodes de transition internes renvoient des événements en attente au lieu de les émettre. Seul le propriétaire de la transaction externe les émet, après le commit. Notifications, statistiques et mises à jour par socket écoutent toutes ces événements de domaine.",
    },
    {
      title: 'Autorisation en couches, fermée par défaut',
      short: 'Jeton, rôle, permission et appartenance à la clinique, vérifiés sur chaque route et chaque socket.',
      problem: "Un rôle dans un jeton ne suffit pas dans une clinique : le personnel doit appartenir à cette clinique, et les administrateurs peuvent retirer des droits à tout moment.",
      decision:
        "Chaque route protégée vérifie l'identité (JWT), puis le rôle, puis les permissions en base, puis l'appartenance à la clinique ou la propriété. Les sockets revérifient les permissions avant chaque événement personnel et retirent les utilisateurs des salons quand leurs droits changent. Le client ne choisit jamais un salon et n'envoie jamais d'identifiant utilisateur : le serveur déduit les deux.",
    },
    {
      title: 'Les documents médicaux restent privés',
      short: 'Buckets privés et URL signées de courte durée derrière NGINX.',
      problem: "Les pièces d'identité et les lettres d'orientation ne doivent jamais être accessibles publiquement, mais l'accueil doit pouvoir les prévisualiser rapidement.",
      decision:
        "Les fichiers sont stockés dans des buckets MinIO privés et servis via des URL signées de courte durée derrière NGINX. Les documents requis dépendent du service (une réservation de machine exige aussi une lettre d'orientation). La taille et le contenu des fichiers sont validés côté serveur.",
    },
  ],
  myWork: {
    situation:
      'La réservation et les documents sont le cœur du produit : tous les autres espaces dépendent de ce que le patient soumet.',
    task: "J'ai porté l'espace patient de bout en bout, des écritures en base jusqu'à l'interface, et construit sa boucle de revue avec l'espace accueil.",
    actions: [
      'Construit la soumission de réservation pour que la réservation et le créneau changent dans une seule transaction : une soumission ratée ne peut jamais valider le créneau seul.',
      "Ajouté les documents requis par service et la boucle de correction : un document remplacé repart en revue à l'accueil sans relancer la réservation.",
      "Construit le tableau de bord patient, les brouillons, les rendez-vous et les vues documents, avec des règles d'annulation appliquées côté serveur (pas d'annulation à moins de 20 minutes du rendez-vous).",
      'Enregistré et affiché les motifs de refus, pour que les patients sachent pourquoi une demande a été refusée.',
      "Appliqué les permissions de réservation des patients et écrit des tests couvrant l'accès aux réservations et aux documents après la révocation d'une permission.",
      "Traduit l'espace patient en anglais, français et arabe (RTL).",
      "Documenté les flux de réservation et de documents dans 41 diagrammes de séquence UML, de l'authentification aux blocages de créneaux, aux téléversements et à la revue.",
      'Contribué à 9 des 15 modules officiels : frameworks, temps réel, ORM, notifications, recherche, téléversement de fichiers, trois langues, permissions et statistiques.',
    ],
    result:
      "Le parcours de réservation patient et la boucle de revue des documents fonctionnent de bout en bout avec l'accueil, en trois langues, dans le cadre d'un rendu ft_transcendence de 15 modules.",
  },
  stack: ['NestJS 11', 'React', 'TypeScript', 'Prisma 5', 'PostgreSQL 16', 'Socket.IO', 'MinIO', 'Docker Compose', 'NGINX', 'Jest', 'Vitest', 'Playwright'],
  images: [
    { src: '/projects/sehaty-dashboard.png', width: 1440, height: 1934, alt: 'Tableau de bord patient de Sehaty montrant une demande de visite en cours de revue' },
    { src: '/projects/sehaty-booking.png', width: 1440, height: 980, alt: 'Calendrier de réservation Sehaty avec les créneaux disponibles' },
  ],
  links: {
    code: 'https://github.com/onevilx/Sehaty',
    caseStudy: '/fr/work/sehaty',
  },
};

export const projects: typeof EN.projects = [
  {
    name: 'Inception',
    kind: 'DevOps, administration système à 1337',
    problem: 'Une stack web installée directement sur un serveur mélange les services, expose trop de ports et se reconstruit difficilement.',
    text: "Une plateforme multi-conteneurs aux images écrites à la main : NGINX comme unique point d'entrée HTTPS, WordPress avec PHP-FPM, MariaDB, cache Redis, FTP et supervision cAdvisor, sur un réseau isolé avec des volumes persistants.",
    stack: ['Docker Compose', 'NGINX', 'SSL/TLS', 'MariaDB', 'Redis'],
    link: 'https://github.com/gadyry/Ince-ption',
    caseStudy: '/fr/work/inception',
  },
  {
    name: 'Serveur de chat IRC',
    kind: 'Réseau, ft_irc à 1337, en binôme',
    problem: 'De nombreux clients doivent discuter en même temps sur un seul thread, et un client lent ne doit jamais bloquer les autres.',
    text: "Un serveur de chat multi-clients en C++98 qui implémente le protocole IRC et fonctionne avec les clients IRC standards, grâce à des sockets non bloquantes et au multiplexage d'E/S avec poll(). En bonus, j'ai conçu et construit MovieBot, un chatbot cinéma intégré au chat : on lui écrit pour obtenir une recommandation de film, la fiche d'un film ou une réplique culte, grâce à sa propre base de 122 films et 393 citations.",
    stack: ['C++98', 'TCP/IP', 'Sockets Unix', 'poll()', 'Bot IRC'],
    link: 'https://github.com/gadyry/ft_irc',
  },
  {
    name: 'Minishell',
    kind: 'Systèmes, Unix',
    problem: 'Reproduire la façon dont Bash exécute pipelines, redirections et signaux, sans fuite de descripteurs de fichiers ni processus zombies.',
    text: "Un shell inspiré de Bash en C avec pipes, redirections, heredocs, variables d'environnement et gestion des signaux.",
    stack: ['C', 'fork / execve', 'pipes', 'signaux'],
  },
];

export const skills: typeof EN.skills = [
  { group: 'Backend', items: ['NestJS', 'Node.js', 'API REST', 'Prisma ORM', 'Socket.IO', 'JWT / RBAC'] },
  { group: 'Frontend', items: ['React', 'TypeScript', 'Vite', 'Tailwind', 'HTML / CSS', 'i18n & RTL', 'Responsive design'] },
  { group: 'Tests & CI/CD', items: ['Jest', 'Vitest', 'Playwright', 'GitHub Actions', 'Git', 'Pull requests', 'Revue de code'] },
  { group: 'Données', items: ['PostgreSQL', 'Transactions & verrous', 'MariaDB', 'Redis', 'MinIO'] },
  { group: 'Architecture', items: ['Modélisation métier', 'Diagrammes de séquence UML', "Diagrammes de cas d'utilisation UML", "Diagrammes d'activité UML", 'Diagrammes de base de données (EA)', 'Machines à états', 'Conception événementielle', "Contrôle d'accès"] },
  { group: 'DevOps', items: ['Docker', 'Docker Compose', 'Dockerfile', 'NGINX', 'TLS / OpenSSL', 'Docker secrets', 'cAdvisor', 'Make'] },
  { group: 'Systèmes & réseaux', items: ['Linux / Unix', 'Bash', 'SSH', 'TCP/IP', 'HTTP', 'Processus Unix', 'Virtualisation'] },
  { group: 'Langages', items: ['TypeScript', 'JavaScript', 'C', 'C++', 'SQL', 'Bash', 'Algorithmique', 'Structures de données', 'POO'] },
  { group: 'Outils IA', items: ['Claude Code', 'Codex'] },
];

export const education: typeof EN.education = [
  { school: '1337 Coding School — UM6P (42 Network)', degree: 'Cursus en ingénierie logicielle', period: "2024 — Aujourd'hui" },
  { school: 'Université Ibn Zohr', degree: 'Licence en Mathématiques & Informatique', period: '2020 — 2024' },
  { school: 'Baccalauréat', degree: 'Sciences Mathématiques A', period: '2020' },
];

export const languages: typeof EN.languages = ['Arabe — langue maternelle', 'Anglais — compétence professionnelle', 'Français — compétence professionnelle'];

export const inception: typeof EN.inception = {
  name: 'Inception',
  subtitle: 'Une infrastructure web conteneurisée, construite image par image',
  oneLiner:
    "Huit services, chacun dans son propre conteneur construit à partir de mon propre Dockerfile, derrière un seul point d'entrée HTTPS. Les identifiants vivent dans des Docker secrets, les données survivent aux reconstructions, et toute la stack démarre avec une seule commande.",
  context: "Projet d'administration système à 1337, en solo",
  problem:
    "Une stack web installée directement sur un serveur mélange tout : les services partagent bibliothèques et utilisateurs, de nombreux ports sont ouverts sur le réseau, les mots de passe traînent dans des fichiers de configuration, et reconstruire la machine oblige à tout refaire à la main.",
  solution:
    "J'ai découpé la stack en un conteneur par service, chacun construit à partir d'Alpine 3.22 avec un Dockerfile que j'ai écrit. Seul NGINX est publié, sur le port 443. Tout le reste communique sur un réseau bridge privé, lit ses identifiants depuis des Docker secrets et garde ses données sur des volumes qui survivent aux conteneurs.",
  numbers: [
    { value: '8', label: 'conteneurs, chaque image construite avec mon propre Dockerfile' },
    { value: '1', label: "point d'entrée HTTPS (port 443, TLS 1.2 et 1.3 uniquement)" },
    { value: '4', label: 'hôtes virtuels routés par NGINX' },
    { value: '6', label: 'identifiants en Docker secrets, aucun dans les images' },
  ],
  layers: [
    { name: 'Client', parts: ['Navigateur :443', 'Client FTP :21'], note: "Rien d'autre sur l'hôte n'est accessible" },
    { name: 'Entrée', parts: ['NGINX :443'], mine: 'NGINX :443', note: 'Terminaison TLS 1.2/1.3, 4 blocs server, certificat auto-signé créé au premier démarrage' },
    { name: 'Applications', parts: ['WordPress + PHP-FPM :9000', 'Site statique :80', 'Adminer :8080', 'cAdvisor :8080'], note: 'FastCGI vers PHP-FPM, reverse proxy pour le reste ; ports exposés uniquement dans le réseau' },
    { name: 'Données', parts: ['MariaDB :3306', 'Redis :6379'], note: "Base de données et cache objet, jamais publiés sur l'hôte" },
    { name: 'Stockage', parts: ['wordpress_data', 'mariadb_data'], note: "Volumes montés sur l'hôte ; NGINX monte le site en lecture seule" },
  ],
  decisions: [
    {
      title: "Une seule porte d'entrée : NGINX sur 443",
      problem: "Chaque port publié est une surface qu'un attaquant peut atteindre. Une base de données ou un panneau d'administration sur le réseau de l'hôte est un vrai risque.",
      decision:
        "Seul NGINX est mappé sur l'hôte, sur le port 443, avec TLS 1.2 et 1.3 uniquement. Il route quatre hôtes virtuels : FastCGI vers PHP-FPM pour WordPress, et reverse proxy vers le site statique, Adminer et cAdvisor. MariaDB, Redis et PHP-FPM utilisent expose, jamais ports : ils ne sont joignables que sur le réseau bridge.",
    },
    {
      title: "Des secrets, pas des variables d'environnement",
      problem: "Des mots de passe dans un Dockerfile ou dans des variables d'environnement finissent dans les couches d'image, dans la sortie de docker inspect et dans les logs.",
      decision:
        "Six identifiants sont déclarés comme Docker secrets et montés en lecture seule dans /run/secrets. Les scripts d'installation les lisent au démarrage. Le Makefile génère les fichiers de secrets et fclean les supprime : ils ne font jamais partie d'une image.",
    },
    {
      title: 'Des images écrites à la main, sur une base figée',
      problem: "Les images toutes faites cachent ce qui tourne à l'intérieur, et un tag latest flottant change sans prévenir.",
      decision:
        "Chaque service est construit à partir d'alpine:3.22 avec mon propre Dockerfile : uniquement les paquets nécessaires, des scripts copiés avec des permissions explicites (--chmod), et un seul entrypoint par conteneur.",
    },
    {
      title: "Une installation que l'on peut relancer sans risque",
      problem: "Un conteneur peut redémarrer à tout moment. Un script d'installation relancé peut effacer une base de données ou réinstaller un site par-dessus des données réelles.",
      decision:
        "Chaque entrypoint vérifie si son travail est déjà fait (le répertoire de données MariaDB, wp-config.php, le certificat TLS) et n'initialise qu'au premier démarrage. WordPress attend que MariaDB réponde sur le port 3306 avant d'installer quoi que ce soit.",
    },
    {
      title: 'Le service est le PID 1',
      problem: "Un démon qui passe en arrière-plan fait s'arrêter le conteneur, et un shell resté en PID 1 avale les signaux d'arrêt.",
      decision:
        "Chaque script se termine par exec et un processus au premier plan (nginx avec daemon off, php-fpm -F, mariadbd) : le service reçoit SIGTERM directement et docker stop l'arrête proprement. restart: unless-stopped le relance après un crash.",
    },
    {
      title: 'Moindre privilège dans les conteneurs',
      problem: "Une installation MariaDB par défaut contient des utilisateurs anonymes, un root accessible à distance et une base de test. Des fichiers web modifiables par le serveur web peuvent être altérés par un attaquant.",
      decision:
        "MariaDB démarre avec un script de durcissement : les utilisateurs anonymes, le root distant et la base de test sont supprimés, et l'utilisateur WordPress n'a de droits que sur sa propre base. PHP-FPM tourne en tant que nobody, les fichiers sont en 644 et les dossiers en 755, et NGINX monte le site en lecture seule.",
    },
  ],
  runbook: [
    { cmd: 'make', text: 'Générer les secrets, construire toutes les images et démarrer la stack' },
    { cmd: 'make ps', text: 'Afficher les conteneurs en cours' },
    { cmd: 'make logs', text: 'Suivre les logs de tous les services' },
    { cmd: 'make down', text: 'Arrêter la stack ; les volumes et les données restent' },
    { cmd: 'make fclean', text: 'Supprimer images, volumes, réseau et secrets' },
    { cmd: 'make re', text: 'Tout reconstruire de zéro' },
  ],
  extras: [
    { title: 'Cache objet Redis', text: 'WordPress met en cache les requêtes en base dans Redis, plafonné à 256 Mo avec éviction LRU.' },
    { title: 'FTP sur le volume du site', text: 'vsftpd partage le volume WordPress, avec les ports passifs 30000 à 30009.' },
    { title: 'Supervision avec cAdvisor', text: 'CPU, mémoire et réseau de chaque conteneur en direct, derrière son propre hôte HTTPS.' },
    { title: 'Adminer', text: 'Une interface de base de données accessible uniquement via NGINX et TLS, jamais sur son propre port.' },
  ],
  skills: ['Docker', 'Docker Compose', 'Dockerfile', 'Alpine Linux', 'NGINX', 'TLS / OpenSSL', 'FastCGI / PHP-FPM', 'Reverse proxy', 'MariaDB', 'Redis', 'vsftpd', 'cAdvisor', 'Docker secrets', 'Volumes', 'Réseaux bridge', 'Scripts shell', 'Make'],
  links: {
    code: 'https://github.com/gadyry/Ince-ption',
    caseStudy: '/fr/work/inception',
  },
};
