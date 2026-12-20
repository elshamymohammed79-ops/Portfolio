"use strict";

const body = document.body;
const html = document.documentElement;

const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
const internalAnchorLinks = Array.from(document.querySelectorAll('a[href^="#"]')).filter(
  (link) => link.getAttribute("href").length > 1
);
const backToTop = document.getElementById("backToTop");
const feedbackSlider = document.getElementById("feedbackSlider");
const feedbackPrev = document.getElementById("feedbackPrev");
const feedbackNext = document.getElementById("feedbackNext");
const typedRole = document.getElementById("typedRole");
const languageSelect = document.getElementById("languageSelect");
const scrollProgress = document.getElementById("scrollProgress");
const pageLoader = document.getElementById("pageLoader");

const THEME_KEY = "portfolio-theme";
const LANGUAGE_KEY = "portfolio-language";

let roleLoopTimeout = null;
let roleLoopToken = 0;

const translations = {
  en: {
    nav: {
      home: "Home",
      about: "About Me",
      education: "Education",
      projects: "Projects",
      skills: "Skills & Tools",
      feedback: "Feedback",
      contacts: "Contacts",
    },
    home: {
      profileTag: "Profile Image Placeholder",
      eyebrow: "Personal Portfolio",
      title: "Hello, I am Mohamed El-Shamy",
      subtitlePrefix: "I am a ",
      roles: ["Flutter Developer", "Leader", "FCI Student"],
      description:
        "Flutter Developer | FCI Student at Zagazig National University | Learning Firebase & Cubit | Building Android & iOS Mobile Apps",
      downloadCv: "Download CV",
      showProjects: "View Projects",
      whatsappCta: "WhatsApp",
      freelanceYardTitle: "Freelance Yard",
      freelanceYardSubtitle: "Work With Me Across Top Platforms",
    },
    freelance: {
      khamsat: "Khamsat",
      freelancer: "Freelancer.com",
      upwork: "Upwork",
    },
    about: {
      title: "About Me - Mohamed El-Shamy",
      p1: "I'm a student and aspiring Flutter Developer who loves building mobile apps. I started learning Flutter because I wanted to create apps that work on both Android and iOS without writing twice the code.",
      p2: "As a student, I've worked on several personal and university projects where I practiced state management (Bloc / Cubit), REST APIs, and Firebase. I'm always eager to learn new things and improve my coding skills.",
      p3: "My goal: To keep growing as a developer, collaborate with others, and eventually build apps that help people in their daily lives.",
      teamwork: "Teamwork",
      leadership: "Leadership",
      communication: "Communication",
      problemSolving: "Problem Solving",
    },
    education: {
      title: "Education",
      degree: "Bachelor's Degree in Computer Science",
      university: "Zagazig National University",
      yearText: "th Year – Present",
      gradeLabel: "Grade:",
      gpaLabel: "GPA:",
    },
    projects: {
      title: "Projects",
      imagePlaceholder: "Project Preview",
      githubLink: "GitHub Link",
      todo: {
        title: "Todo App - Local Database (SQFlite / Hive)",
        desc: "A clean and simple task management app that allows users to organize their daily tasks. Users can add, edit, delete, and mark tasks as completed. All data is stored locally on the device, so it works perfectly without an internet connection.",
        f1: "Add / Edit / Delete tasks",
        f2: "Mark tasks as completed",
        f3: "Persistent local storage using SQFlite / Hive",
        f4: "Simple and user-friendly interface",
      },
      weather: {
        title: "Weather & News App - REST API Integration (Khabr App)",
        desc: "A multi-purpose app that provides real-time weather forecasts and the latest news from around the world. This project demonstrates my ability to work with multiple REST APIs inside a single Flutter application.",
        f1: "Search weather by city name",
        f2: "Display current temperature, humidity, and wind speed",
        f3: "Dynamic UI based on weather condition",
        f4: "Fetch latest news from categories",
        f5: "View headlines, images, summaries",
        f6: "Open full article in browser",
      },
      ecom: {
        title: "E-commerce UI Clone - YUM QUICK",
        desc: "A front-end clone of a modern e-commerce app interface focused on responsive UI/UX.",
        f1: "Product listing page",
        f2: "Product details screen",
        f3: "Shopping cart page",
        f4: "Smooth animations",
      },
    },
    skills: {
      title: "Skills & Tools",
      problem: "Problem Solving",
    },
    feedback: {
      title: "How I Work",
      subtitle: "My approach to development",
      n1: "Mohamed Hassan",
      n2: "Ahmed Samir",
      n3: "Sarah Nour",
      n4: "Omar Youssef",
      c1: "Thank you for your dedication and clean project work.",
      c2: "Thank you for the great teamwork and strong Flutter effort.",
      c3: "Thank you for your creative UI and smooth app interactions.",
      c4: "Thank you for your problem-solving mindset and consistency.",
    },
    contacts: {
      title: "Contacts",
      email: "Email",
      hireMeCta: "Hire Me / Work With Me",
      primaryEmail: "Primary Email:",
      secondaryEmail: "Secondary Email:",
      businessEmail: "Business Email:",
      editable: "Editable Placeholder",
      freelanceYard: "Freelance Yard",
      workWithMe: "Work With Me",
      freelanceEditable: "Editable Profile Placeholders",
      whatsapp: "WhatsApp",
      whatsappHint: "Replace with your real WhatsApp number",
      github: "GitHub",
      linkedin: "LinkedIn",
      facebook: "Facebook",
      instagram: "Instagram",
      tiktok: "TikTok",
      behance: "Behance",
    },
    footer: {
      tagline: "Built with creativity, clean code, and strong product thinking.",
      freelanceYard: "Freelance Yard",
      backHome: "Back to Home",
    },
  },
  fr: {
    nav: {
      home: "Accueil",
      about: "A propos",
      education: "Formation",
      projects: "Projets",
      skills: "Competences & Outils",
      feedback: "Avis",
      contacts: "Contacts",
    },
    home: {
      profileTag: "Espace reserve pour la photo",
      eyebrow: "Portfolio Personnel",
      title: "Bonjour, je suis Mohamed El-Shamy",
      subtitlePrefix: "Je suis ",
      roles: ["Developpeur Flutter", "Leader", "Etudiant FCI"],
      description:
        "Developpeur Flutter | Etudiant FCI a l'Universite Nationale de Zagazig | Apprentissage de Firebase & Cubit | Applications Android & iOS",
      downloadCv: "Telecharger le CV",
      showProjects: "Voir les Projets",
      whatsappCta: "WhatsApp",
      freelanceYardTitle: "Espace Freelance",
      freelanceYardSubtitle: "Travaillez avec moi sur les meilleures plateformes",
    },
    freelance: {
      khamsat: "Khamsat",
      freelancer: "Freelancer.com",
      upwork: "Upwork",
    },
    about: {
      title: "A propos de moi - Mohamed El-Shamy",
      p1: "Je suis etudiant et developpeur Flutter en devenir, passionne par les applications mobiles. J'ai choisi Flutter pour creer des applications Android et iOS sans dupliquer le code.",
      p2: "En tant qu'etudiant, j'ai realise plusieurs projets personnels et universitaires avec Bloc / Cubit, API REST et Firebase. J'apprends continuellement pour progresser.",
      p3: "Mon objectif: evoluer en tant que developpeur, collaborer avec les autres et creer des applications utiles dans la vie quotidienne.",
      teamwork: "Travail d'equipe",
      leadership: "Leadership",
      communication: "Communication",
      problemSolving: "Resolution de problemes",
    },
    education: {
      title: "Formation",
      degree: "Licence en Informatique",
      university: "Universite Nationale de Zagazig",
      yearText: "e annee - Present",
      gradeLabel: "Note:",
      gpaLabel: "Moyenne:",
    },
    projects: {
      title: "Projets",
      imagePlaceholder: "Apercu du Projet",
      githubLink: "Lien GitHub",
      todo: {
        title: "Application Todo - Base de Donnees Locale (SQFlite / Hive)",
        desc: "Une application simple de gestion des taches. Les utilisateurs peuvent ajouter, modifier, supprimer et marquer les taches comme terminees. Les donnees sont stockees localement sans internet.",
        f1: "Ajouter / Modifier / Supprimer des taches",
        f2: "Marquer les taches comme terminees",
        f3: "Stockage local persistant avec SQFlite / Hive",
        f4: "Interface simple et conviviale",
      },
      weather: {
        title: "Application Meteo & News - Integration API REST (Khabr App)",
        desc: "Une application polyvalente qui fournit la meteo en temps reel et les dernieres actualites mondiales. Ce projet montre mon integration de plusieurs API REST dans Flutter.",
        f1: "Rechercher la meteo par ville",
        f2: "Afficher temperature, humidite et vitesse du vent",
        f3: "Interface dynamique selon la meteo",
        f4: "Recuperer les actualites par categories",
        f5: "Afficher titres, images et resumes",
        f6: "Ouvrir l'article complet dans le navigateur",
      },
      ecom: {
        title: "Clone UI E-commerce - YUM QUICK",
        desc: "Un clone front-end d'une interface e-commerce moderne axe sur une UI/UX responsive.",
        f1: "Page de liste des produits",
        f2: "Ecran details produit",
        f3: "Page panier",
        f4: "Animations fluides",
      },
    },
    skills: {
      title: "Competences & Outils",
      problem: "Resolution de problemes",
    },
    feedback: {
      title: "Avis",
      subtitle: "Ce que les gens disent",
      n1: "Mohamed Hassan",
      n2: "Ahmed Samir",
      n3: "Sarah Nour",
      n4: "Omar Youssef",
      c1: "Merci pour ton serieux et la qualite de ton travail.",
      c2: "Merci pour le bon esprit d'equipe et ton effort Flutter.",
      c3: "Merci pour ton UI creative et la fluidite des interactions.",
      c4: "Merci pour ta constance et ta pensee de resolution.",
    },
    contacts: {
      title: "Contacts",
      email: "E-mail",
      hireMeCta: "Engagez-moi / Travaillez avec moi",
      primaryEmail: "E-mail principal:",
      secondaryEmail: "E-mail secondaire:",
      businessEmail: "E-mail professionnel:",
      editable: "Espace modifiable",
      freelanceYard: "Espace Freelance",
      workWithMe: "Travaillez avec moi",
      freelanceEditable: "Liens de profil modifiables",
      whatsapp: "WhatsApp",
      whatsappHint: "Remplacez par votre vrai numero WhatsApp",
      github: "GitHub",
      linkedin: "LinkedIn",
      facebook: "Facebook",
      instagram: "Instagram",
      tiktok: "TikTok",
      behance: "Behance",
    },
    footer: {
      tagline: "Cree avec creativite, code propre et vision produit.",
      freelanceYard: "Espace Freelance",
      backHome: "Retour a l'accueil",
    },
  },
  de: {
    nav: {
      home: "Start",
      about: "Uber mich",
      education: "Ausbildung",
      projects: "Projekte",
      skills: "Skills & Tools",
      feedback: "Feedback",
      contacts: "Kontakte",
    },
    home: {
      profileTag: "Profilbild Platzhalter",
      eyebrow: "Personliches Portfolio",
      title: "Hallo, ich bin Mohamed El-Shamy",
      subtitlePrefix: "Ich bin ",
      roles: ["Flutter Entwickler", "Leader", "FCI Student"],
      description:
        "Flutter Entwickler | FCI Student an der Zagazig National University | Lerne Firebase & Cubit | Android & iOS Apps bauen",
      downloadCv: "CV herunterladen",
      showProjects: "Projekte ansehen",
      whatsappCta: "WhatsApp",
      freelanceYardTitle: "Freelance Yard",
      freelanceYardSubtitle: "Arbeite mit mir auf Top-Plattformen",
    },
    freelance: {
      khamsat: "Khamsat",
      freelancer: "Freelancer.com",
      upwork: "Upwork",
    },
    about: {
      title: "Uber mich - Mohamed El-Shamy",
      p1: "Ich bin Student und angehender Flutter Entwickler mit Leidenschaft fur mobile Apps. Ich habe Flutter gelernt, um Android und iOS Apps ohne doppelten Code zu erstellen.",
      p2: "Als Student habe ich an personlichen und Uni-Projekten gearbeitet und dabei Bloc / Cubit, REST APIs und Firebase eingesetzt. Ich lerne standig weiter.",
      p3: "Mein Ziel: Als Entwickler wachsen, mit anderen zusammenarbeiten und Apps bauen, die Menschen im Alltag helfen.",
      teamwork: "Teamarbeit",
      leadership: "Leadership",
      communication: "Kommunikation",
      problemSolving: "Problemlosung",
    },
    education: {
      title: "Ausbildung",
      degree: "Bachelor in Informatik",
      university: "Zagazig National University",
      yearText: ". Jahr - Aktuell",
      gradeLabel: "Note:",
      gpaLabel: "GPA:",
    },
    projects: {
      title: "Projekte",
      imagePlaceholder: "Projektvorschau",
      githubLink: "GitHub-Link",
      todo: {
        title: "Todo App - Lokale Datenbank (SQFlite / Hive)",
        desc: "Eine saubere und einfache Aufgabenverwaltung. Nutzer konnen Aufgaben hinzufugen, bearbeiten, loschen und als erledigt markieren. Alle Daten werden lokal gespeichert und funktionieren ohne Internet.",
        f1: "Aufgaben hinzufugen / bearbeiten / loschen",
        f2: "Aufgaben als erledigt markieren",
        f3: "Persistente lokale Speicherung mit SQFlite / Hive",
        f4: "Einfache und benutzerfreundliche Oberflache",
      },
      weather: {
        title: "Wetter & News App - REST API Integration (Khabr App)",
        desc: "Eine vielseitige App mit Echtzeit-Wetterdaten und aktuellen Nachrichten. Dieses Projekt zeigt meine Fahigkeit, mehrere REST APIs in einer Flutter App zu integrieren.",
        f1: "Wetter per Stadtname suchen",
        f2: "Temperatur, Luftfeuchtigkeit und Windgeschwindigkeit anzeigen",
        f3: "Dynamische UI je nach Wetter",
        f4: "Aktuelle Nachrichten nach Kategorien laden",
        f5: "Uberschriften, Bilder und Zusammenfassungen anzeigen",
        f6: "Vollstandigen Artikel im Browser offnen",
      },
      ecom: {
        title: "E-commerce UI Clone - YUM QUICK",
        desc: "Ein Front-end Clone einer modernen E-commerce App mit Fokus auf responsive UI/UX.",
        f1: "Produktlisten-Seite",
        f2: "Produktdetails-Seite",
        f3: "Warenkorb-Seite",
        f4: "Flussige Animationen",
      },
    },
    skills: {
      title: "Skills & Tools",
      problem: "Problemlosung",
    },
    feedback: {
      title: "Feedback",
      subtitle: "Was andere sagen",
      n1: "Mohamed Hassan",
      n2: "Ahmed Samir",
      n3: "Sarah Nour",
      n4: "Omar Youssef",
      c1: "Danke fur dein Engagement und deine saubere Arbeit.",
      c2: "Danke fur starke Teamarbeit und deinen Flutter Einsatz.",
      c3: "Danke fur dein kreatives UI und flussige Interaktionen.",
      c4: "Danke fur deine Konstanz und Problemlosung.",
    },
    contacts: {
      title: "Kontakte",
      email: "E-Mail",
      hireMeCta: "Hire Me / Arbeite mit mir",
      primaryEmail: "Primare E-Mail:",
      secondaryEmail: "Sekundare E-Mail:",
      businessEmail: "Business E-Mail:",
      editable: "Bearbeitbarer Platzhalter",
      freelanceYard: "Freelance Yard",
      workWithMe: "Arbeite mit mir",
      freelanceEditable: "Bearbeitbare Profil-Links",
      whatsapp: "WhatsApp",
      whatsappHint: "Ersetze mit deiner echten WhatsApp Nummer",
      github: "GitHub",
      linkedin: "LinkedIn",
      facebook: "Facebook",
      instagram: "Instagram",
      tiktok: "TikTok",
      behance: "Behance",
    },
    footer: {
      tagline: "Erstellt mit Kreativitat, sauberem Code und Produktfokus.",
      freelanceYard: "Freelance Yard",
      backHome: "Zuruck nach oben",
    },
  },
  ar: {
    nav: {
      home: "الرئيسية",
      about: "نبذة عني",
      education: "التعليم",
      projects: "المشاريع",
      skills: "المهارات والأدوات",
      feedback: "التقييمات",
      contacts: "الاتصالات",
    },
    home: {
      profileTag: "Ù…ÙƒØ§Ù† Ù…Ø®ØµØµ Ù„ØµÙˆØ±Ø© Ø§Ù„Ù…Ù„Ù Ø§Ù„Ø´Ø®ØµÙŠ",
      eyebrow: "Ø¨ÙˆØ±ØªÙÙˆÙ„ÙŠÙˆ Ø´Ø®ØµÙŠ",
      title: "العنوان الرئيسي",
      subtitlePrefix: "Ø£Ù†Ø§ ",
      roles: ["مطور Flutter", "قائد", "طالب FCI"],
      description:
        "مطور Flutter | Ø·Ø§Ù„Ø¨ FCI ÙÙŠ Ø¬Ø§Ù…Ø¹Ø© Ø§Ù„Ø²Ù‚Ø§Ø²ÙŠÙ‚ Ø§Ù„ÙˆØ·Ù†ÙŠØ© | Ø£ØªØ¹Ù„Ù… Firebase Ùˆ Cubit | Ø£Ø¨Ù†ÙŠ ØªØ·Ø¨ÙŠÙ‚Ø§Øª Android Ùˆ iOS",
      downloadCv: "ØªØ­Ù…ÙŠÙ„ Ø§Ù„Ø³ÙŠØ±Ø© Ø§Ù„Ø°Ø§ØªÙŠØ©",
      showProjects: "Ø¹Ø±Ø¶ Ø§Ù„Ù…Ø´Ø§Ø±ÙŠØ¹",
      whatsappCta: "ÙˆØ§Øª Ø³ Ø¨",
      freelanceYardTitle: " Ø³ Ø® Ù… Ø¯",
      freelanceYardSubtitle: " Ø¹ Ù… Ù„ Ù… ÙŠ Ø¹ Ù… Ù„ Ù… Ù† Ù… Ú© Ù‡",
    },
    freelance: {
      khamsat: "Ø®Ù…Ø³Ø§Øª",
      freelancer: "Freelancer.com",
      upwork: "Upwork",
    },
    about: {
      title: "Ù†Ø¨Ø°Ø© Ø¹Ù†ÙŠ - Ù…Ø­Ù…Ø¯ Ø§Ù„Ø´Ø§Ù…ÙŠ",
      p1: "Ø£Ù†Ø§ Ø·Ø§Ù„Ø¨ ÙˆÙ…Ø·ÙˆØ± Flutter Ø·Ù…ÙˆØ­ Ø£Ø­Ø¨ Ø¨Ù†Ø§Ø¡ ØªØ·Ø¨ÙŠÙ‚Ø§Øª Ø§Ù„Ù…ÙˆØ¨Ø§ÙŠÙ„. Ø¨Ø¯Ø£Øª ØªØ¹Ù„Ù… Flutter Ù„Ø£Ù†Ù†ÙŠ Ø£Ø±Ø¯Øª Ø¥Ù†Ø´Ø§Ø¡ ØªØ·Ø¨ÙŠÙ‚Ø§Øª ØªØ¹Ù…Ù„ Ø¹Ù„Ù‰ Android Ùˆ iOS Ø¨Ø¯ÙˆÙ† ÙƒØªØ§Ø¨Ø© Ø§Ù„ÙƒÙˆØ¯ Ù…Ø±ØªÙŠÙ†.",
      p2: "ÙƒØ·Ø§Ù„Ø¨ØŒ Ø¹Ù…Ù„Øª Ø¹Ù„Ù‰ Ø¹Ø¯Ø© Ù…Ø´Ø§Ø±ÙŠØ¹ Ø´Ø®ØµÙŠØ© ÙˆØ¬Ø§Ù…Ø¹ÙŠØ© ÙˆØªØ¯Ø±Ø¨Øª ÙÙŠÙ‡Ø§ Ø¹Ù„Ù‰ Ø¥Ø¯Ø§Ø±Ø© Ø§Ù„Ø­Ø§Ù„Ø© (Bloc / Cubit) Ùˆ REST APIs Ùˆ Firebase. Ø£Ù†Ø§ Ø¯Ø§Ø¦Ù…Ù‹Ø§ Ù…ØªØ­Ù…Ø³ Ù„Ù„ØªØ¹Ù„Ù… ÙˆØ§Ù„ØªØ·ÙˆÙŠØ±.",
      p3: "Ù‡Ø¯ÙÙŠ: Ø§Ù„Ø§Ø³ØªÙ…Ø±Ø§Ø± ÙÙŠ Ø§Ù„Ù†Ù…Ùˆ ÙƒÙ…Ø·ÙˆØ±ØŒ ÙˆØ§Ù„ØªØ¹Ø§ÙˆÙ† Ù…Ø¹ Ø§Ù„Ø¢Ø®Ø±ÙŠÙ†ØŒ ÙˆØ¨Ù†Ø§Ø¡ ØªØ·Ø¨ÙŠÙ‚Ø§Øª Ù…ÙÙŠØ¯Ø© ÙÙŠ Ø§Ù„Ø­ÙŠØ§Ø© Ø§Ù„ÙŠÙˆÙ…ÙŠØ©.",
      teamwork: "Ø§Ù„Ø¹Ù…Ù„ Ø§Ù„Ø¬Ù…Ø§Ø¹ÙŠ",
      leadership: "Ø§Ù„Ù‚ÙŠØ§Ø¯Ø©",
      communication: "Ø§Ù„ØªÙˆØ§ØµÙ„",
      problemSolving: "Ø­Ù„ Ø§Ù„Ù…Ø´ÙƒÙ„Ø§Øª",
    },
    education: {
      title: "Ø§Ù„ØªØ¹Ù„ÙŠÙ…",
      degree: "Ø¨ÙƒØ§Ù„ÙˆØ±ÙŠÙˆØ³ Ø¹Ù„ÙˆÙ… Ø§Ù„Ø­Ø§Ø³Ø¨",
      university: "Ø¬Ø§Ù…Ø¹Ø© Ø§Ù„Ø²Ù‚Ø§Ø²ÙŠÙ‚ Ø§Ù„ÙˆØ·Ù†ÙŠØ©",
      yearText: "Ø§Ù„Ø³Ù†Ø© Ø§Ù„Ø«Ø§Ù„Ø«Ø© - Ø­ØªÙ‰ Ø§Ù„Ø¢Ù†",
      gradeLabel: "Ø§Ù„ØªÙ‚Ø¯ÙŠØ±:",
      gpaLabel: "Ø§Ù„Ù…Ø¹Ø¯Ù„:",
    },
    projects: {
      title: "Ø§Ù„Ù…Ø´Ø§Ø±ÙŠØ¹",
      imagePlaceholder: "Ù…Ø¹Ø§ÙŠÙ†Ø© Ø§Ù„Ù…Ø´Ø±ÙˆØ¹",
      githubLink: "Ø±Ø§Ø¨Ø· GitHub",
      todo: {
        title: "ØªØ·Ø¨ÙŠÙ‚ Ø§Ù„Ù…Ù‡Ø§Ù… - Ù‚Ø§Ø¹Ø¯Ø© Ø¨ÙŠØ§Ù†Ø§Øª Ù…Ø­Ù„ÙŠØ© (SQFlite / Hive)",
        desc: "ØªØ·Ø¨ÙŠÙ‚ Ø¨Ø³ÙŠØ· ÙˆÙ…Ù†Ø¸Ù… Ù„Ø¥Ø¯Ø§Ø±Ø© Ø§Ù„Ù…Ù‡Ø§Ù… Ø§Ù„ÙŠÙˆÙ…ÙŠØ©. ÙŠÙ…ÙƒÙ† Ù„Ù„Ù…Ø³ØªØ®Ø¯Ù… Ø¥Ø¶Ø§ÙØ© ÙˆØªØ¹Ø¯ÙŠÙ„ ÙˆØ­Ø°Ù Ø§Ù„Ù…Ù‡Ø§Ù… ÙˆØªØ­Ø¯ÙŠØ¯Ù‡Ø§ ÙƒÙ…ÙƒØªÙ…Ù„Ø©. ÙŠØªÙ… Ø­ÙØ¸ Ø§Ù„Ø¨ÙŠØ§Ù†Ø§Øª Ù…Ø­Ù„ÙŠÙ‹Ø§ ÙˆÙŠØ¹Ù…Ù„ Ø¨Ø¯ÙˆÙ† Ø¥Ù†ØªØ±Ù†Øª.",
        f1: "Ø¥Ø¶Ø§ÙØ© / ØªØ¹Ø¯ÙŠÙ„ / Ø­Ø°Ù Ø§Ù„Ù…Ù‡Ø§Ù…",
        f2: "ØªØ­Ø¯ÙŠØ¯ Ø§Ù„Ù…Ù‡Ø§Ù… ÙƒÙ…ÙƒØªÙ…Ù„Ø©",
        f3: "Ø­ÙØ¸ Ù…Ø­Ù„ÙŠ Ø¯Ø§Ø¦Ù… Ø¨Ø§Ø³ØªØ®Ø¯Ø§Ù… SQFlite / Hive",
        f4: "ÙˆØ§Ø¬Ù‡Ø© Ø¨Ø³ÙŠØ·Ø© ÙˆØ³Ù‡Ù„Ø© Ø§Ù„Ø§Ø³ØªØ®Ø¯Ø§Ù…",
      },
      weather: {
        title: "ØªØ·Ø¨ÙŠÙ‚ Ø§Ù„Ø·Ù‚Ø³ ÙˆØ§Ù„Ø£Ø®Ø¨Ø§Ø± - ØªÙƒØ§Ù…Ù„ REST API (Khabr App)",
        desc: "ØªØ·Ø¨ÙŠÙ‚ Ù…ØªØ¹Ø¯Ø¯ Ø§Ù„Ø§Ø³ØªØ®Ø¯Ø§Ù…Ø§Øª ÙŠØ¹Ø±Ø¶ Ø§Ù„Ø·Ù‚Ø³ Ø§Ù„ÙÙˆØ±ÙŠ ÙˆØ¢Ø®Ø± Ø§Ù„Ø£Ø®Ø¨Ø§Ø± Ù…Ù† Ø­ÙˆÙ„ Ø§Ù„Ø¹Ø§Ù„Ù…. Ù‡Ø°Ø§ Ø§Ù„Ù…Ø´Ø±ÙˆØ¹ ÙŠÙˆØ¶Ø­ Ù‚Ø¯Ø±ØªÙŠ Ø¹Ù„Ù‰ Ø§Ù„ØªØ¹Ø§Ù…Ù„ Ù…Ø¹ Ø£ÙƒØ«Ø± Ù…Ù† REST API Ø¯Ø§Ø®Ù„ ØªØ·Ø¨ÙŠÙ‚ Flutter ÙˆØ§Ø­Ø¯.",
        f1: "Ø§Ù„Ø¨Ø­Ø« Ø¹Ù† Ø§Ù„Ø·Ù‚Ø³ Ø¨Ø§Ø³Ù… Ø§Ù„Ù…Ø¯ÙŠÙ†Ø©",
        f2: "Ø¹Ø±Ø¶ Ø¯Ø±Ø¬Ø© Ø§Ù„Ø­Ø±Ø§Ø±Ø© ÙˆØ§Ù„Ø±Ø·ÙˆØ¨Ø© ÙˆØ³Ø±Ø¹Ø© Ø§Ù„Ø±ÙŠØ§Ø­",
        f3: "ÙˆØ§Ø¬Ù‡Ø© Ø¯ÙŠÙ†Ø§Ù…ÙŠÙƒÙŠØ© Ø­Ø³Ø¨ Ø­Ø§Ù„Ø© Ø§Ù„Ø·Ù‚Ø³",
        f4: "Ø¬Ù„Ø¨ Ø¢Ø®Ø± Ø§Ù„Ø£Ø®Ø¨Ø§Ø± Ø­Ø³Ø¨ Ø§Ù„ØªØµÙ†ÙŠÙØ§Øª",
        f5: "Ø¹Ø±Ø¶ Ø§Ù„Ø¹Ù†Ø§ÙˆÙŠÙ† ÙˆØ§Ù„ØµÙˆØ± ÙˆØ§Ù„Ù…Ù„Ø®ØµØ§Øª",
        f6: "ÙØªØ­ Ø§Ù„Ù…Ù‚Ø§Ù„ ÙƒØ§Ù…Ù„Ù‹Ø§ ÙÙŠ Ø§Ù„Ù…ØªØµÙØ­",
      },
      ecom: {
        title: "Ù†Ø³Ø®Ø© ÙˆØ§Ø¬Ù‡Ø© Ù…ØªØ¬Ø± Ø¥Ù„ÙƒØªØ±ÙˆÙ†ÙŠ - YUM QUICK",
        desc: "Ù†Ø³Ø®Ø© ÙˆØ§Ø¬Ù‡Ø© Ø£Ù…Ø§Ù…ÙŠØ© Ù„ØªØ·Ø¨ÙŠÙ‚ Ù…ØªØ¬Ø± Ø¥Ù„ÙƒØªØ±ÙˆÙ†ÙŠ Ø­Ø¯ÙŠØ« Ù…Ø¹ ØªØ±ÙƒÙŠØ² Ø¹Ù„Ù‰ UI/UX Ø§Ù„Ù…ØªØ¬Ø§ÙˆØ¨Ø©.",
        f1: "ØµÙØ­Ø© Ø¹Ø±Ø¶ Ø§Ù„Ù…Ù†ØªØ¬Ø§Øª",
        f2: "ØµÙØ­Ø© ØªÙØ§ØµÙŠÙ„ Ø§Ù„Ù…Ù†ØªØ¬",
        f3: "ØµÙØ­Ø© Ø³Ù„Ø© Ø§Ù„Ù…Ø´ØªØ±ÙŠØ§Øª",
        f4: "Ø­Ø±ÙƒØ§Øª Ø³Ù„Ø³Ø©",
      },
    },
    skills: {
      title: "Ø§Ù„Ù…Ù‡Ø§Ø±Ø§Øª ÙˆØ§Ù„Ø£Ø¯ÙˆØ§Øª",
      problem: "Ø­Ù„ Ø§Ù„Ù…Ø´ÙƒÙ„Ø§Øª",
    },
    feedback: {
      title: "Ø§Ù„Ø¢Ø±Ø§Ø¡",
      subtitle: "Ù…Ø§Ø°Ø§ ÙŠÙ‚ÙˆÙ„ Ø§Ù„Ø¢Ø®Ø±ÙˆÙ†",
      n1: "Mohamed Hassan",
      n2: "Ahmed Samir",
      n3: "Sarah Nour",
      n4: "Omar Youssef",
      c1: "Ø´ÙƒØ±Ù‹Ø§ Ø¹Ù„Ù‰ Ø§Ù„ØªØ²Ø§Ù…Ùƒ ÙˆØ¬ÙˆØ¯Ø© Ø¹Ù…Ù„Ùƒ ÙÙŠ Ø§Ù„Ù…Ø´Ø§Ø±ÙŠØ¹.",
      c2: "Ø´ÙƒØ±Ù‹Ø§ Ø¹Ù„Ù‰ Ø±ÙˆØ­ Ø§Ù„ØªØ¹Ø§ÙˆÙ† ÙˆØ§Ù„Ù…Ø¬Ù‡ÙˆØ¯ Ø§Ù„Ù‚ÙˆÙŠ ÙÙŠ Flutter.",
      c3: "Ø´ÙƒØ±Ù‹Ø§ Ø¹Ù„Ù‰ Ø§Ù„ÙˆØ§Ø¬Ù‡Ø© Ø§Ù„Ø¥Ø¨Ø¯Ø§Ø¹ÙŠØ© ÙˆØ³Ù„Ø§Ø³Ø© Ø§Ù„ØªÙØ§Ø¹Ù„.",
      c4: "Ø´ÙƒØ±Ù‹Ø§ Ø¹Ù„Ù‰ Ø§Ù„ØªÙÙƒÙŠØ± Ø§Ù„Ù…Ù†Ø·Ù‚ÙŠ ÙˆØ§Ù„Ø§Ø³ØªÙ…Ø±Ø§Ø±ÙŠØ©.",
    },
    contacts: {
      title: "Ø§Ù„ØªÙˆØ§ØµÙ„",
      email: "Ø§Ù„Ø¨Ø±ÙŠØ¯ Ø§Ù„Ø¥Ù„ÙƒØªØ±ÙˆÙ†ÙŠ",
      hireMeCta: "ÙˆØ¸ÙÙ†ÙŠ / Ø§Ø¹Ù…Ù„ Ù…Ø¹ÙŠ",
      primaryEmail: "Ø§Ù„Ø¨Ø±ÙŠØ¯ Ø§Ù„Ø£Ø³Ø§Ø³ÙŠ:",
      secondaryEmail: "Ø§Ù„Ø¨Ø±ÙŠØ¯ Ø§Ù„Ø«Ø§Ù†ÙˆÙŠ:",
      businessEmail: "Ø¨Ø±ÙŠØ¯ Ø§Ù„Ø£Ø¹Ù…Ø§Ù„:",
      editable: "Ø­Ù‚Ù„ Ù‚Ø§Ø¨Ù„ Ù„Ù„ØªØ¹Ø¯ÙŠÙ„",
      freelanceYard: "Ø³Ø§Ø­Ø© Ø§Ù„Ø¹Ù…Ù„ Ø§Ù„Ø­Ø±",
      workWithMe: "Ø§Ø¹Ù…Ù„ Ù…Ø¹ÙŠ",
      freelanceEditable: "Ø±ÙˆØ§Ø¨Ø· Ø§Ù„Ø­Ø³Ø§Ø¨Ø§Øª Ù‚Ø§Ø¨Ù„Ø© Ù„Ù„ØªØ¹Ø¯ÙŠÙ„",
      whatsapp: "ÙˆØ§ØªØ³Ø§Ø¨",
      whatsappHint: "Ø§Ø³ØªØ¨Ø¯Ù„ Ù‡Ø°Ø§ Ø¨Ø±Ù‚Ù… ÙˆØ§ØªØ³Ø§Ø¨ Ø§Ù„Ø­Ù‚ÙŠÙ‚ÙŠ",
      github: "Ø¬ÙŠØª Ù‡Ø§Ø¨",
      linkedin: "Ù„ÙŠÙ†ÙƒØ¯Ø¥Ù†",
      facebook: "ÙÙŠØ³Ø¨ÙˆÙƒ",
      instagram: "Ø¥Ù†Ø³ØªØ¬Ø±Ø§Ù…",
      tiktok: "ØªÙŠÙƒ ØªÙˆÙƒ",
      behance: "Ø¨ÙŠÙ‡Ø§Ù†Ø³",
    },
    footer: {
      tagline: "ØªÙ… Ø§Ù„Ø¨Ù†Ø§Ø¡ Ø¨Ø¥Ø¨Ø¯Ø§Ø¹ ÙˆÙƒÙˆØ¯ Ù†Ø¸ÙŠÙ ÙˆØ±Ø¤ÙŠØ© Ù‚ÙˆÙŠØ© Ù„Ù„Ù…Ù†ØªØ¬.",
      freelanceYard: "Ø³Ø§Ø­Ø© Ø§Ù„Ø¹Ù…Ù„ Ø§Ù„Ø­Ø±",
      backHome: "Ø§Ù„Ø¹ÙˆØ¯Ø© Ù„Ù„Ø±Ø¦ÙŠØ³ÙŠØ©",
    },
  },
};

function readTranslation(lang, keyPath) {
  const source = translations[lang] || translations.en;
  const value = keyPath.split(".").reduce((acc, key) => (acc ? acc[key] : undefined), source);
  if (value !== undefined) return value;
  return keyPath.split(".").reduce((acc, key) => (acc ? acc[key] : undefined), translations.en);
}

function setTheme(theme) {
  body.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);

  const icon = themeToggle.querySelector("i");
  if (icon) {
    icon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
  }
}

function initTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "light" || savedTheme === "dark") {
    setTheme(savedTheme);
    return;
  }

  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  setTheme(prefersDark ? "dark" : "light");
}

function toggleTheme() {
  const current = body.getAttribute("data-theme");
  setTheme(current === "dark" ? "light" : "dark");
}

function closeMenu() {
  mainNav.classList.remove("open");
  menuToggle.classList.remove("open");
}

function toggleMenu() {
  mainNav.classList.toggle("open");
  menuToggle.classList.toggle("open");
}

function stopRoleRotation() {
  if (roleLoopTimeout) {
    clearTimeout(roleLoopTimeout);
    roleLoopTimeout = null;
  }
}

function startRoleRotation(lang) {
  if (!typedRole) return;
  stopRoleRotation();

  const roles = readTranslation(lang, "home.roles");
  if (!Array.isArray(roles) || !roles.length) {
    typedRole.textContent = "";
    return;
  }

  roleLoopToken += 1;
  const activeToken = roleLoopToken;

  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const loop = () => {
    if (activeToken !== roleLoopToken) return;

    const roleText = roles[roleIndex];
    const typeSpeed = deleting ? 45 : 78;
    const pauseAfterType = 1100;
    const pauseAfterDelete = 260;

    if (!deleting) {
      charIndex += 1;
      typedRole.textContent = roleText.slice(0, charIndex);

      if (charIndex >= roleText.length) {
        deleting = true;
        roleLoopTimeout = setTimeout(loop, pauseAfterType);
        return;
      }
    } else {
      charIndex -= 1;
      typedRole.textContent = roleText.slice(0, Math.max(charIndex, 0));

      if (charIndex <= 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        roleLoopTimeout = setTimeout(loop, pauseAfterDelete);
        return;
      }
    }

    roleLoopTimeout = setTimeout(loop, typeSpeed);
  };

  loop();
}

function applyTranslations(lang) {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n");
    const value = readTranslation(lang, key);
    if (typeof value === "string") {
      element.textContent = value;
    }
  });

  startRoleRotation(lang);
  document.title = `Mohamed El-Shamy | ${readTranslation(lang, "nav.home")}`;
}

function setLanguage(lang, save = true) {
  const supported = ["ar", "en", "fr", "de"];
  const selectedLang = supported.includes(lang) ? lang : "en";
  const isRtl = selectedLang === "ar";

  html.setAttribute("lang", selectedLang);
  html.setAttribute("dir", isRtl ? "rtl" : "ltr");
  body.classList.toggle("rtl-mode", isRtl);

  if (languageSelect) {
    languageSelect.value = selectedLang;
  }

  applyTranslations(selectedLang);

  if (save) {
    localStorage.setItem(LANGUAGE_KEY, selectedLang);
  }
}

function initLanguage() {
  const savedLanguage = localStorage.getItem(LANGUAGE_KEY);
  setLanguage(savedLanguage || "en", false);
}

function updateBackToTop() {
  if (window.scrollY > 520) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
}

function updateScrollProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollable <= 0) return;
  const progress = Math.min((window.scrollY / scrollable) * 100, 100);
  scrollProgress.style.width = `${progress}%`;
}

function setActiveNavLink() {
  let currentId = "home";

  navLinks.forEach((link) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    const rect = target.getBoundingClientRect();
    if (rect.top <= 140 && rect.bottom > 140) {
      currentId = target.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
  });
}

function smoothScrollTo(hash) {
  const target = document.querySelector(hash);
  if (!target) return;

  const navbarHeight = document.querySelector(".navbar").offsetHeight;
  const top = target.getBoundingClientRect().top + window.scrollY - navbarHeight + 2;

  window.scrollTo({
    top,
    behavior: "smooth",
  });
}

function animateCounter(counterElement) {
  if (!counterElement || counterElement.dataset.animated === "true") return;

  const target = Number(counterElement.dataset.target || "0");
  const decimals = Number(counterElement.dataset.decimals || "0");
  const duration = 1100;
  const startTime = performance.now();

  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const value = target * progress;
    counterElement.textContent = value.toFixed(decimals);

    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      counterElement.dataset.animated = "true";
    }
  }

  requestAnimationFrame(tick);
}

function initRevealAnimations() {
  const revealElements = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("visible");

        const meter = entry.target.querySelector(".skill-meter span");
        if (meter && !meter.dataset.animated) {
          meter.style.width = `${meter.dataset.level || 0}%`;
          meter.dataset.animated = "true";
        }

        entry.target.querySelectorAll(".counter-value").forEach((counter) => animateCounter(counter));
      });
    },
    { threshold: 0.18 }
  );

  revealElements.forEach((el) => observer.observe(el));
}

function initFeedbackSlider() {
  if (!feedbackSlider || !feedbackPrev || !feedbackNext) return;

  const card = feedbackSlider.querySelector(".feedback-card");
  const gap = 16;
  const scrollAmount = card ? card.getBoundingClientRect().width + gap : 320;

  feedbackPrev.addEventListener("click", () => {
    feedbackSlider.scrollBy({ left: -scrollAmount, behavior: "smooth" });
  });

  feedbackNext.addEventListener("click", () => {
    feedbackSlider.scrollBy({ left: scrollAmount, behavior: "smooth" });
  });
}

function initParallax() {
  const parallaxItems = document.querySelectorAll(".parallax-item");
  if (!parallaxItems.length) return;

  window.addEventListener("mousemove", (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 14;
    const y = (event.clientY / window.innerHeight - 0.5) * 14;

    parallaxItems.forEach((item) => {
      item.style.transform = `translate3d(${x * 0.35}px, ${y * 0.35}px, 0)`;
    });
  });
}

function initTiltCards() {
  if (window.matchMedia("(pointer: coarse)").matches) return;

  const cards = document.querySelectorAll("[data-tilt]");
  cards.forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rotateY = ((x / rect.width) * 2 - 1) * 4.5;
      const rotateX = ((y / rect.height) * -2 + 1) * 4.5;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

function initMagneticButtons() {
  if (window.matchMedia("(pointer: coarse)").matches) return;

  document.querySelectorAll(".magnetic").forEach((element) => {
    element.addEventListener("mousemove", (event) => {
      const rect = element.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      element.style.transform = `translate(${x * 0.08}px, ${y * 0.08}px)`;
    });

    element.addEventListener("mouseleave", () => {
      element.style.transform = "";
    });
  });
}

function initCursor() {
  const cursorDot = document.getElementById("cursorDot");
  const cursorRing = document.getElementById("cursorRing");
  if (!cursorDot || !cursorRing) return;
  if (window.matchMedia("(pointer: coarse)").matches) return;

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let ringX = targetX;
  let ringY = targetY;

  const render = () => {
    ringX += (targetX - ringX) * 0.18;
    ringY += (targetY - ringY) * 0.18;

    cursorDot.style.left = `${targetX}px`;
    cursorDot.style.top = `${targetY}px`;
    cursorRing.style.left = `${ringX}px`;
    cursorRing.style.top = `${ringY}px`;

    requestAnimationFrame(render);
  };

  window.addEventListener("mousemove", (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
    body.classList.add("cursor-ready");
  });

  document.querySelectorAll("a, button, .contact-link, .project-card, .skill-card").forEach((target) => {
    target.addEventListener("mouseenter", () => body.classList.add("cursor-hover"));
    target.addEventListener("mouseleave", () => body.classList.remove("cursor-hover"));
  });

  render();
}

function initParticles() {
  const canvas = document.getElementById("particleCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const particles = [];
  const particleCount = 38;

  const resizeCanvas = () => {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const createParticles = () => {
    particles.length = 0;
    for (let i = 0; i < particleCount; i += 1) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 2 + 0.8,
        speedX: (Math.random() - 0.5) * 0.16,
        speedY: (Math.random() - 0.5) * 0.16,
      });
    }
  };

  const animate = () => {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    ctx.fillStyle = "rgba(255,255,255,0.22)";

    particles.forEach((particle) => {
      particle.x += particle.speedX;
      particle.y += particle.speedY;

      if (particle.x < -20) particle.x = window.innerWidth + 20;
      if (particle.x > window.innerWidth + 20) particle.x = -20;
      if (particle.y < -20) particle.y = window.innerHeight + 20;
      if (particle.y > window.innerHeight + 20) particle.y = -20;

      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
    });

    requestAnimationFrame(animate);
  };

  resizeCanvas();
  createParticles();
  animate();

  window.addEventListener("resize", () => {
    resizeCanvas();
    createParticles();
  });
}

function initGsapAnimations() {
  if (!window.gsap) return;

  if (window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
  }

  window.gsap.from(".brand", {
    opacity: 0,
    y: -14,
    duration: 0.75,
    ease: "power2.out",
  });

  window.gsap.from(".home-right > *", {
    opacity: 0,
    y: 34,
    duration: 0.85,
    stagger: 0.1,
    ease: "power3.out",
    delay: 0.1,
  });

  window.gsap.from(".profile-frame", {
    opacity: 0,
    y: 34,
    scale: 0.94,
    duration: 0.95,
    ease: "power3.out",
  });

  if (window.ScrollTrigger) {
    window.gsap.utils.toArray(".section-title").forEach((title) => {
      window.gsap.from(title, {
        opacity: 0,
        y: 24,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: {
          trigger: title,
          start: "top 82%",
        },
      });
    });
  }
}

function initMotionAnimations() {
  if (!window.Motion) return;

  const { animate, inView, stagger } = window.Motion;
  if (typeof animate !== "function") return;

  animate(
    ".circle-btn",
    { y: [0, -5, 0] },
    {
      duration: 3.8,
      delay: stagger(0.35),
      ease: "ease-in-out",
      repeat: Infinity,
    }
  );

  if (typeof inView === "function") {
    inView(
      ".section-title",
      (element) => {
        animate(
          element,
          {
            opacity: [0.65, 1],
            y: [18, 0],
            filter: ["blur(6px)", "blur(0px)"],
          },
          { duration: 0.75, ease: "ease-out" }
        );
      },
      { amount: 0.4 }
    );
  }
}

function initLoaderTransition() {
  const finishLoading = () => {
    setTimeout(() => {
      body.classList.add("loaded");
      if (pageLoader) {
        pageLoader.setAttribute("aria-hidden", "true");
      }
    }, 500);
  };

  if (document.readyState === "complete") {
    finishLoading();
    return;
  }

  window.addEventListener("load", finishLoading);
}

function initEvents() {
  themeToggle.addEventListener("click", toggleTheme);
  menuToggle.addEventListener("click", toggleMenu);

  if (languageSelect) {
    languageSelect.addEventListener("change", (event) => {
      setLanguage(event.target.value, true);
    });
  }

  internalAnchorLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const hash = link.getAttribute("href");
      if (!hash || !hash.startsWith("#")) return;
      event.preventDefault();
      smoothScrollTo(hash);
      closeMenu();
    });
  });

  document.addEventListener("click", (event) => {
    const clickInsideNav = mainNav.contains(event.target);
    const clickMenuButton = menuToggle.contains(event.target);
    if (!clickInsideNav && !clickMenuButton) {
      closeMenu();
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", () => {
    updateBackToTop();
    setActiveNavLink();
    updateScrollProgress();
  });
}

function init() {
  initTheme();
  initLanguage();
  initRevealAnimations();
  initFeedbackSlider();
  initParallax();
  initTiltCards();
  initMagneticButtons();
  initCursor();
  initParticles();
  initGsapAnimations();
  initMotionAnimations();
  initLoaderTransition();
  initEvents();

  updateBackToTop();
  setActiveNavLink();
  updateScrollProgress();
}

init();


