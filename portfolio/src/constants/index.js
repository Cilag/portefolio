export const IDENTITY = {
  name: "Guillaume Ozoux",
  role: "Infrastructure système & réseau",
  city: "Bordeaux, France",
  status: "Recherche de CDI / CDD",
  github: "https://github.com/Cilag",
};

export const HERO_CONTENT = `Je construis, je documente et je fais tourner ma propre infrastructure : un serveur Proxmox à la maison, une dizaine de services en conteneurs, des sauvegardes qui se restaurent vraiment et des outils qui se surveillent tout seuls. En alternance depuis 2024, je cherche un CDI ou un CDD en infrastructure système et réseau.`;

export const ABOUT_TEXT = [
  `Tout a commencé par une question simple : comment ça marche, vraiment ? Depuis, j'apprends en construisant. Mon homelab est mon atelier : chaque service y est décrit dans un dépôt Git, déployé par une seule commande, sauvegardé automatiquement et surveillé.`,
  `J'aime les choses sobres et solides : des versions épinglées, des secrets chiffrés, des tests de santé qui vérifient le vrai service et pas seulement le conteneur, et une procédure de reconstruction chronométrée plutôt que supposée.`,
];

export const FACTS = [
  { label: "Basé à", value: "Bordeaux" },
  { label: "École", value: "Ynov Bordeaux" },
  { label: "Recherche", value: "CDI / CDD infra" },
  { label: "Terrain de jeu", value: "Proxmox, Docker, Linux" },
];

// Compétences, d'après le CV et les projets du homelab. Chaque groupe devient un bandeau qui défile.
export const SKILLS = [
  {
    id: "01",
    label: "Systèmes & virtualisation",
    pitch: "Administrer des serveurs Linux et Windows, virtualiser et conteneuriser des services.",
    tone: "mauve",
    items: ["Proxmox", "Linux", "Windows Server", "VMware", "VirtualBox", "Vagrant", "Docker", "LXC", "systemd"],
  },
  {
    id: "02",
    label: "Réseau & sécurité",
    pitch: "Segmenter un réseau, exposer des services en HTTPS, filtrer et chiffrer.",
    tone: "comp",
    items: ["GNS3", "VyOS", "VLAN", "WireGuard", "DNS / AdGuard", "Caddy", "PKI interne", "nftables", "sops / age"],
  },
  {
    id: "03",
    label: "Automatisation & ops",
    pitch: "Déployer en une commande, scripter, sauvegarder et superviser.",
    tone: "paper",
    items: ["Ansible", "Terraform", "Bash", "PowerShell", "GitHub Actions", "restic", "Uptime Kuma", "GCP"],
  },
  {
    id: "04",
    label: "Développement",
    pitch: "Écrire des scripts, des API et des interfaces web, et les tester.",
    tone: "outline",
    items: ["Python", "Go", "C#", "Java", "JavaScript", "TypeScript", "React", "PHP", "MySQL", "PostgreSQL", "Unity", "Figma"],
  },
];

export const SAVOIR_FAIRE = [
  "Configurer des services sous Linux",
  "Administrer un serveur Windows",
  "Installer et configurer des composants réseau",
  "Concevoir et exposer une API",
  "Évaluer la sécurité applicative",
  "Rédiger un cahier des charges",
];

export const LANGUES = [
  { name: "Français", level: "Natif" },
  { name: "Anglais", level: "Intermédiaire" },
  { name: "Espagnol", level: "Intermédiaire" },
];

export const EXPERIENCES = [
  {
    year: "Depuis 2024",
    role: "Alternant support IT",
    company: "Ynov, siège de Mérignac",
    description: `En alternance depuis 2024 : traitement et orientation des tickets des utilisateurs, support technique de niveau 1, préparation et configuration des ordinateurs portables et des tours, et conduite d'un projet pour améliorer l'efficacité des services avec les autres départements.`,
    technologies: ["Support N1", "Ticketing", "Windows", "Configuration matérielle"],
  },
  {
    year: "Depuis 2024",
    role: "Master Informatique, Infrastructure & SI",
    company: "Ynov Bordeaux, en alternance",
    description: `Formation en alternance orientée infrastructure et systèmes d'information : administration Linux et Windows, réseau, virtualisation, automatisation et sécurité.`,
    technologies: ["Linux", "Windows Server", "Réseau", "Virtualisation"],
  },
  {
    year: "2024",
    role: "Stagiaire en infrastructure système et réseau",
    company: "Cheops Technology",
    description: `Scripts PowerShell pour automatiser la configuration des GPO, assistance aux interventions système de l'agence de Bordeaux, déploiement d'environnements virtualisés dans le showroom et accompagnement pendant les interventions d'infrastructure.`,
    technologies: ["PowerShell", "Bash", "VMware", "Active Directory"],
  },
];

// Catégories : "Infrastructure", "Service", "Application"
export const PROJECTS = [
  {
    title: "Homelab Proxmox",
    category: "Infrastructure",
    year: "2026",
    summary: "Un serveur personnel décrit entièrement en code.",
    description:
      "Hyperviseur Proxmox qui héberge des conteneurs LXC et des VM, chaque service étant décrit dans un dépôt Git en Docker Compose. Une seule commande déploie une pile, prépare ses dossiers et joue son contrôle de santé. Les secrets sont chiffrés avec sops/age, la CI rejoue les tests et le lint à chaque push, et la reconstruction d'un service sur un LXC vierge a été chronométrée à 176 secondes.",
    technologies: ["Proxmox", "LXC", "Docker Compose", "sops/age", "GitHub Actions"],
  },
  {
    title: "Bordeaux Mobility",
    category: "Application",
    year: "2026",
    summary: "La mobilité et le stationnement bordelais en temps réel.",
    description:
      "Tableau de bord construit sur l'open data du DataHub de Bordeaux Métropole : disponibilité des parkings, mobilité et stationnement dans la métropole, avec mise en cache et rafraîchissement des données côté client.",
    technologies: ["React", "Vite", "TanStack Query", "Vercel", "Open data"],
    link: "https://bordeaux-mobility.vercel.app",
  },
  {
    title: "AdGuard Home",
    category: "Service",
    year: "2026",
    summary: "Le DNS de toute la maison.",
    description:
      "Filtrage de la publicité pour tous les appareils et réécriture de tous les noms *.home.arpa vers le reverse proxy. Le contrôle de santé teste une vraie résolution DNS et la réécriture attendue, pas seulement le conteneur, et la sauvegarde exclut le journal des requêtes, volumineux.",
    technologies: ["AdGuard Home", "DNS", "Docker", "LXC"],
  },
  {
    title: "Vaultwarden",
    category: "Service",
    year: "2026",
    summary: "Un gestionnaire de mots de passe hébergé à la maison.",
    description:
      "Serveur compatible Bitwarden, joignable uniquement en HTTPS par le proxy. Le port n'accepte que le proxy grâce à une règle iptables réappliquée à chaque démarrage, la base Postgres vit sur un réseau Docker interne, et trois protections se cumulent : export pg_dump automatique, sauvegarde du LXC et deux sondes de supervision.",
    technologies: ["Vaultwarden", "PostgreSQL", "iptables", "restic"],
  },
  {
    title: "Reverse proxy *.home.arpa",
    category: "Service",
    year: "2026",
    summary: "Un nom propre et un certificat pour chaque service.",
    description:
      "Caddy donne à chaque service une adresse https://<service>.home.arpa avec un certificat signé par une autorité interne. Ajouter un service tient en trois lignes, le certificat de Proxmox est vérifié au lieu d'être accepté les yeux fermés, et l'accès à distance passe par un VPN WireGuard.",
    technologies: ["Caddy", "TLS", "PKI interne", "WireGuard"],
  },
  {
    title: "Sauvegardes restic",
    category: "Infrastructure",
    year: "2026",
    summary: "Des sauvegardes qu'un hôte compromis ne peut pas effacer.",
    description:
      "Chaque hôte se sauvegarde automatiquement vers un serveur restic en mode ajout seul, avec un dépôt privé par hôte. Les bases sont exportées avant l'envoi, un ménage et une vérification tournent depuis l'hôte Proxmox, et une copie hors site vers Backblaze B2 est prête à être activée.",
    technologies: ["restic", "rest-server", "pg_dump", "cron"],
  },
  {
    title: "Supervision Uptime Kuma",
    category: "Service",
    year: "2026",
    summary: "Savoir tout de suite si un service ou une sauvegarde a raté.",
    description:
      "Sondes HTTPS qui vérifient vraiment le certificat de la CA interne, et moniteurs « push » envoyés par chaque sauvegarde uniquement si toutes les piles de l'hôte ont réussi : une sauvegarde oubliée ne passe pas inaperçue.",
    technologies: ["Uptime Kuma", "HTTPS", "Monitoring"],
  },
  {
    title: "Ollama & Jarvis",
    category: "Service",
    year: "2026",
    summary: "Des modèles de langage locaux sur GPU pour l'assistant vocal.",
    description:
      "Ollama sur une RTX 4060 Ti pour l'assistant vocal Jarvis de Home Assistant. Une garde écrite en Python et couverte par des tests arrête le service dès qu'un modèle déborde sur le processeur ou que la carte chauffe trop, et le choix du modèle repose sur un banc de mesures.",
    technologies: ["Ollama", "NVIDIA GPU", "Python", "Home Assistant"],
  },
  {
    title: "Hermes Agent",
    category: "Infrastructure",
    year: "2026",
    summary: "Un agent IA cloisonné qui opère le homelab.",
    description:
      "Services natifs systemd sur un LXC dédié : passerelle, pont Jarvis et Telegram, filtre Home Assistant. L'installation est idempotente, le pare-feu nftables est validé avant d'être appliqué et seuls deux hôtes peuvent joindre le filtre. L'agent dispose d'un bac à sable sur un réseau isolé.",
    technologies: ["systemd", "nftables", "Python", "LXC"],
  },
  {
    title: "Routeur VyOS",
    category: "Infrastructure",
    year: "2026",
    summary: "Un réseau isolé pour les objets connectés.",
    description:
      "Routeur VyOS virtualisé qui sépare les objets connectés du reste du réseau par VLAN, avec un accès VPN WireGuard. La configuration est versionnée et accompagnée de playbooks Ansible.",
    technologies: ["VyOS", "VLAN", "WireGuard", "Ansible"],
  },
  {
    title: "Home Assistant & objets connectés",
    category: "Service",
    year: "2026",
    summary: "La maison, ses objets connectés et son assistant vocal.",
    description:
      "Configuration complète de la maison versionnée dans Git : automatisations, tableau de bord, thème et intégrations sur mesure, avec la logique testée hors de Home Assistant et un retour arrière automatique si une configuration est refusée. Elle pilote les objets connectés de l'appartement, isolés sur leur propre réseau, et l'assistant vocal Jarvis.",
    technologies: ["Home Assistant", "Python", "YAML", "Réseau IoT isolé"],
    devices: [
      "Philips Hue Color Lamp",
      "Philips Hue Color Luster",
      "Philips Hue Play HDMI Sync Box",
      "SwitchBot Meter Plus",
      "Dreame D10 Plus Gen 2",
      "Freebox Pop",
    ],
  },
  {
    title: "Melosphere",
    category: "Application",
    year: "2024",
    summary: "Trouver, télécharger et organiser sa musique.",
    description:
      "Site web pour rechercher ses titres à partir d'une URL YouTube, découvrir de nouveaux morceaux, les télécharger et créer des playlists téléchargeables directement sur sa machine.",
    technologies: ["React", "Node.js", "Python", "Tailwind"],
  },
];

export const CONTACT = {
  address: "Bordeaux 33000, France",
  email: "ozouxguillaume@gmail.com",
};
