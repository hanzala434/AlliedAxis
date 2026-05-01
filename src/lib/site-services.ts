/** Content mirrored on the home page (Features + Services) and expanded on /services */

export type DeliveredService = {
  title: string;
  description: string;
  /** Extra copy for the dedicated Services page */
  detail: string;
  imageSrc: string;
  imageWidth: number;
  imageHeight: number;
  sizes?: string;
  loading: "eager" | "lazy";
};

export const deliveredSection = {
  title: "Services We Deliver",
  subtitle:
    "From modern web apps and stores to AI integrations and conversational experiences",
};

export const deliveredServices: DeliveredService[] = [
  {
    title: "Web Development",
    description:
      "Custom websites and web apps—fast, accessible, and built to scale with your product roadmap.",
    detail:
      "We ship production-grade frontends and APIs with clear ownership, observability, and release cadences that match your team. From marketing sites to complex dashboards, accessibility and performance are first-class.",
    imageSrc: "/images/web_dev.png",
    imageWidth: 852,
    imageHeight: 480,
    loading: "eager",
  },
  {
    title: "Ecommerce Stores",
    description:
      "High-converting storefronts, checkout flows, and catalog systems tailored to how you sell online.",
    detail:
      "Headless or integrated commerce, subscriptions, tax, and fulfillment hooks—implemented with your operations team so merchandising and support stay in sync.",
    imageSrc: "/images/ecom.jpg",
    imageWidth: 852,
    imageHeight: 480,
    sizes: "(max-width: 767px) 100vw, (max-width: 991px) 728px, 852px",
    loading: "eager",
  },
  {
    title: "AI Models Integrations",
    description:
      "Connect LLMs and AI APIs to your stack—securely, with guardrails and observability baked in.",
    detail:
      "RAG pipelines, prompt/version management, evaluation harnesses, and cost controls—so AI features stay reliable as models and traffic change.",
    imageSrc: "/images/ai.jpg",
    imageWidth: 852,
    imageHeight: 480,
    sizes: "(max-width: 767px) 100vw, (max-width: 991px) 728px, 852px",
    loading: "lazy",
  },
  {
    title: "Chat and Voice Bots",
    description:
      "Intelligent assistants across chat and voice—trained on your content and wired to your tools.",
    detail:
      "Omnichannel assistants with human handoff, CRM and ticketing integrations, and analytics on resolution quality—tuned for your brand voice.",
    imageSrc: "/images/chatbot.jpg",
    imageWidth: 636,
    imageHeight: 480,
    sizes: "(max-width: 636px) 100vw, 636px",
    loading: "lazy",
  },
];

export const partnerSection = {
  title: "How We Partner With You",
  subtitle:
    "Design, engineering, and operations aligned—so your product stays shippable and reliable",
  uiUxTitle: "UI/UX",
  uiUxBullets: [
    "User research, information architecture, and interaction design.",
    "Design systems and responsive UI that match your brand.",
    "Usability validation so flows convert and support stays clear.",
  ],
  uiUxDetail:
    "We pair designers with engineers early—shared Figma systems, tokens, and accessibility reviews—so implementation matches intent and iteration stays cheap.",
};

export type PartnerServiceCard = {
  icon: string;
  title: string;
  description: string;
  detail: string;
};

export const partnerServiceCards: PartnerServiceCard[] = [
  {
    icon: "/images/icon-20-1-.svg",
    title: "DevOps Solutions",
    description: "CI/CD, cloud infrastructure, monitoring, and releases you can trust in production.",
    detail:
      "Terraform-ready foundations, GitOps workflows, SLIs/SLOs, and on-call runbooks—so your team ships often without surprise incidents.",
  },
  {
    icon: "/images/icon-20-3-.svg",
    title: "Web Development",
    description: "Frontends, APIs, and integrations—maintainable code that matches your roadmap.",
    detail:
      "Type-safe APIs, component libraries, and testing strategy aligned to how your product org works—not a throwaway prototype.",
  },
  {
    icon: "/images/icon-20-2-.svg",
    title: "Ecommerce Stores",
    description: "Catalogs, checkout, and ops workflows tuned for conversion and repeat buyers.",
    detail:
      "Performance budgets for PLP/PDP, experimentation hooks, and back-office automation so merchandising can move fast safely.",
  },
];
