export type Lang = "no" | "en";

export type Service = {
  title: string;
  description: string;
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  client: string;
  period: string;
  role: string;
  description: string;
  tags: string[];
  links: ProjectLink[];
};

export type Content = {
  htmlLang: string;
  altLang: Lang;
  altLangLabel: string;
  altLangPath: string;
  path: string;
  meta: {
    title: string;
    description: string;
  };
  intro: {
    statement: string;
    paragraphs: string[];
  };
  services: {
    heading: string;
    items: Service[];
  };
  projects: {
    heading: string;
    items: Project[];
    footnote: string;
  };
  contact: {
    heading: string;
    lead: string;
    emailLabel: string;
    location: string;
    socialLabel: string;
    links: ProjectLink[];
  };
};

const socialLinks: ProjectLink[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/ryfylke-react-as/",
  },
  { label: "Portfolio", href: "https://haakon.dev" },
  {
    label: "Github",
    href: "https://github.com/ryfylke-react-as",
  },
  {
    label: "NPM",
    href: "https://www.npmjs.com/org/ryfylke-react",
  },
];

export const content: Record<Lang, Content> = {
  no: {
    htmlLang: "no",
    altLang: "en",
    altLangLabel: "EN",
    altLangPath: "/en",
    path: "/",
    meta: {
      title: "Ryfylke React — produktutvikling fra Suldal",
      description:
        "Ryfylke React AS tar produkter fra idé til lansering — med blikk for brukeropplevelse og design. Arbeid for Telenor Cybersecurity, Neddi og Koding.no.",
    },
    intro: {
      statement:
        "Jeg tar produkter fra uklar idé til noe folk faktisk bruker.",
      paragraphs: [
        "Ryfylke React er et enmannsfirma fra Suldal. Jeg jobber gjennom hele veien fra skisse til lansering — grensesnitt, brukerflyt, arkitektur og alt det litt kjedeligere imellom.",
        "Etter elleve år med webutvikling har jeg lært at den vanskeligste jobben sjelden er å skrive koden, men å finne ut hva som faktisk bør bygges. Jeg jobber tettest med små team som vil ha noen som både kan ta designdiskusjonen og sette den i produksjon.",
      ],
    },
    services: {
      heading: "Hva jeg kan hjelpe med",
      items: [
        {
          title: "Produktutvikling",
          description:
            "Fra skisse og prototype til noe folk faktisk tar i bruk.",
        },
        {
          title: "Brukeropplevelse & design",
          description:
            "Brukerflyt, grensesnitt og detaljene som gjør det godt å bruke.",
        },
        {
          title: "Datavisualisering",
          description:
            "Store og rotete datasett gjort begripelige.",
        },
        {
          title: "Arkitektur & skalering",
          description:
            "Kodebaser som tåler å vokse — og team som tåler å vokse i dem.",
        },
        {
          title: "Tilgjengelighet",
          description:
            "Løsninger som virker for alle, ikke bare for de fleste.",
        },
        {
          title: "Polering",
          description:
            "Animasjon, ytelse og de siste ti prosentene.",
        },
      ],
    },
    projects: {
      heading: "Utvalgte prosjekter",
      items: [
        {
          client: "Koding.no",
          period: "2026–nå",
          role: "Grunnlegger & utvikler",
          description:
            "Interaktive kodekurs på norsk, etter mantraet «lær det ved å lage det». Kurs med oppgaver, lekeplasser og visualiseringer, et kodeverksted i nettleseren, fellesskap og Feide-pålogging for skoler. Startet som et åpen kildekode-initiativ i 2023 og relansert som en fullverdig læringsplattform.",
          tags: ["React Router", "Cloudflare", "Stripe", "Feide"],
          links: [
            { label: "koding.no", href: "https://koding.no" },
            {
              label: "Les mer",
              href: "https://haakon.dev/portfolio/koding-no-relaunch",
            },
          ],
        },
        {
          client: "Neddi",
          period: "2024–2026",
          role: "Frontend-konsulent & produktutvikler",
          description:
            "En plattform som samler innkjøp og læring for skoler i hele Europa. Jeg jobbet med grensesnittet, brukerflyten på tvers av roller, internasjonalisering og integrasjonen mot ERP-systemene som håndterer ordrene.",
          tags: [
            "Remix",
            "Internasjonalisering",
            "Rollestyring",
            "ERP",
          ],
          links: [
            { label: "neddi.com", href: "https://neddi.com" },
            {
              label: "Les mer",
              href: "https://haakon.dev/portfolio/neddi",
            },
          ],
        },
        {
          client: "Telenor Cybersecurity",
          period: "2021–2024",
          role: "Frontend-konsulent",
          description:
            "Verktøy for logganalyse og korrelasjon av hendelsesdata fra maskinvare og programvare. Jeg bygde de interne komponentene for datautforskning og visualisering, satte opp testing og dokumentasjon, og loset nye utviklere inn i kodebasen. Firmaets aller første kontrakt — og fortsatt det prosjektet jeg har lært mest av.",
          tags: [
            "Datavisualisering",
            "React",
            "TypeScript",
            "Testing",
          ],
          links: [
            {
              label: "Les mer",
              href: "https://haakon.dev/portfolio/telenor",
            },
          ],
        },
      ],
      footnote:
        "Før firmaet: prosjekter for Equinor og NDLA gjennom Idean (Capgemini).",
    },
    contact: {
      heading: "Har du et produkt som skal bygges?",
      lead: "Eller en idé som trenger å bli konkret? Send meg en epost, så tar vi en prat.",
      emailLabel: "hakon@ryfylke.dev",
      location: "Ryfylke React AS — Suldal kommune, Norge",
      socialLabel: "Sosiale lenker",
      links: socialLinks,
    },
  },
  en: {
    htmlLang: "en",
    altLang: "no",
    altLangLabel: "NO",
    altLangPath: "/",
    path: "/en",
    meta: {
      title: "Ryfylke React — product development from Suldal",
      description:
        "Ryfylke React AS takes products from idea to launch — with an eye for user experience and design. Work for Telenor Cybersecurity, Neddi and Koding.no.",
    },
    intro: {
      statement:
        "I take products from a vague idea to something people actually use.",
      paragraphs: [
        "Ryfylke React is a one-person company based in Suldal, Norway. I work the whole way from sketch to launch — the interface, the user flow, the architecture, and all the slightly duller bits in between.",
        "Eleven years of web development has taught me that the hard part is rarely writing the code; it is working out what should be built in the first place. I work best with small teams who want someone who can both hold the design conversation and ship the result.",
      ],
    },
    services: {
      heading: "What I can help with",
      items: [
        {
          title: "Product development",
          description:
            "From sketch and prototype to something people actually use.",
        },
        {
          title: "User experience & design",
          description:
            "Flows, interfaces, and the details that make them pleasant.",
        },
        {
          title: "Data visualisation",
          description:
            "Large and messy datasets made comprehensible.",
        },
        {
          title: "Architecture & scaling",
          description:
            "Codebases that can grow — and teams that can grow inside them.",
        },
        {
          title: "Accessibility",
          description:
            "Software that works for everyone, not just for most people.",
        },
        {
          title: "Polish",
          description:
            "Motion, performance, and the final ten percent.",
        },
      ],
    },
    projects: {
      heading: "Selected work",
      items: [
        {
          client: "Koding.no",
          period: "2026–now",
          role: "Founder & developer",
          description:
            "Interactive coding courses in Norwegian, built around the idea of “learn it by making it”. Courses with exercises, playgrounds and visualisations, an in-browser code workshop, a community, and Feide login for schools. Started as an open source initiative in 2023 and relaunched as a full learning platform.",
          tags: ["React Router", "Cloudflare", "Stripe", "Feide"],
          links: [
            { label: "koding.no", href: "https://koding.no" },
            {
              label: "Case study",
              href: "https://haakon.dev/portfolio/koding-no-relaunch",
            },
          ],
        },
        {
          client: "Neddi",
          period: "2024–2026",
          role: "Frontend consultant & product developer",
          description:
            "A platform bringing procurement and learning together for schools across Europe. I worked on the interface, the user flows across roles, internationalisation, and the integration with the ERP systems that process the orders.",
          tags: [
            "Remix",
            "Internationalisation",
            "Role management",
            "ERP",
          ],
          links: [
            { label: "neddi.com", href: "https://neddi.com" },
            {
              label: "Case study",
              href: "https://haakon.dev/portfolio/neddi",
            },
          ],
        },
        {
          client: "Telenor Cybersecurity",
          period: "2021–2024",
          role: "Frontend consultant",
          description:
            "Tooling for log analysis and correlation of event data from hardware and software. I built the in-house components for data exploration and visualisation, set up testing and documentation, and onboarded new developers into the codebase. My company's very first contract — and still the project I have learned the most from.",
          tags: [
            "Data visualisation",
            "React",
            "TypeScript",
            "Testing",
          ],
          links: [
            {
              label: "Case study",
              href: "https://haakon.dev/portfolio/telenor",
            },
          ],
        },
      ],
      footnote:
        "Before the company: projects for Equinor and NDLA through Idean (Capgemini).",
    },
    contact: {
      heading: "Got a product that needs building?",
      lead: "Or an idea that needs to become concrete? Send me an email and let's talk.",
      emailLabel: "hakon@ryfylke.dev",
      location: "Ryfylke React AS — Suldal, Norway",
      socialLabel: "Social links",
      links: socialLinks,
    },
  },
};
