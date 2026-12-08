export type Project = {
  id: string
  eyebrow: string
  title: string
  summary: string
  image: string
  alt: string
  tags: string[]
  clientLine: string
  challenge: string
  approach: string
  outcomes: string[]
  // False only when the image is a real artefact of the project, such as an architecture diagram.
  illustrativeImage: boolean
  // Paths on the platform docs site (see platformDocs.ts).
  docLinks?: { label: string; path: string }[]
  // Only for products that are publicly deployed.
  liveUrl?: string
}

// No email address is published on the site; enquiries go via LinkedIn.
export const linkedInUrl = 'https://www.linkedin.com/in/jamesashton/'

// Engagment attribution matters: Zero21 work is distinguished from earlier career experience.
export const projects: Project[] = [
  {
    id: 'ai-broadcast',
    eyebrow: 'ZERO21 ENGAGEMENT · 2026',
    title: 'AI-Driven Sports Broadcasting Platform',
    summary: 'Architecture and delivery of a production platform combining live sports data, automated programming and generative AI.',
    image: '/images/broadcast-control-room.webp',
    alt: 'Illustrative image of a sports broadcast control room',
    tags: ['Java / Spring Boot', 'Spring AI', 'React', 'FFmpeg'],
    clientLine: 'Independent client engagement · January–September 2026',
    challenge: 'A new sports-broadcasting venture needed a resilient platform for continuous media playout and automated programming around Spain’s La Quiniela football pools competition.',
    approach: 'Designed reusable enterprise foundations for secure Java microservices and modular React applications, including identity, authorisation, scaffolding and AI-assisted development workflows. Built an event-driven broadcast platform combining live sports data, LLMs, generative media and deterministic operational controls.',
    outcomes: [
      'Delivered a production broadcast automation platform.',
      'Established reusable platform capabilities for future applications.',
      'Owned architecture, implementation, deployment and production incident investigation.',
    ],
    illustrativeImage: true,
  },
  {
    id: 'relativenorth',
    eyebrow: 'ZERO21 PLATFORM · 2026',
    title: 'Relative North: Market Compass & Trading Terminal',
    summary: 'A live market compass that measures an asset against a basket of currencies and gold, with a trading terminal, built on Zero21’s own application framework.',
    image: '/images/relativenorth-architecture.webp',
    alt: 'Container diagram of Relative North: the public site and admin module, the market data, Relative North and trading services, a shared stream library and client package, the Kafka event backbone, and the Kraken and Coinbase exchange feeds',
    tags: ['Spring Boot', 'Kafka Streams', 'React', 'STOMP · WebSocket'],
    clientLine: 'Zero21 flagship product, designed and built by James Ashton · September–December 2026',
    challenge: 'Most charts price an asset in US dollars, so a weak dollar looks like a strong asset. Relative North asks whether an asset is really strengthening against a whole basket of currencies (USD, EUR, GBP, JPY, CHF) and gold, and shows the answer as a compass of bearing, breadth and coherence, alongside charts and paper trading on live prices.',
    approach: 'Built on CHAD as three services, an admin module and a public site, shipped as a dedicated stack with its own identity server. Product effort went on a Kafka Streams analytics pipeline with versioned, replayable algorithms, a dockable trading terminal and a paper trading engine. Public sign-up, account linking and token-secured STOMP channels were built into the framework itself, so every application now inherits them.',
    outcomes: [
      'From a generated service to a deployed, three-service product in under twelve weeks.',
      'Live prices from Kraken and Coinbase, streamed through Kafka into a real-time compass over STOMP.',
      'A dockable trading terminal with paper trading, risk limits, a kill switch and a nine-page back office.',
      'Live in production, with its architecture, decisions and code published as public documentation.',
    ],
    illustrativeImage: false,
    docLinks: [
      { label: 'Read the full case study', path: '/case-studies/relativenorth' },
      { label: 'Public identity sign-in', path: '/code/09-public-identity-sign-in' },
      { label: 'A product run as a dedicated stack', path: '/adr/0008-dedicated-product-stack' },
    ],
    liveUrl: 'https://relativenorth.zero21.cloud',
  },
  {
    id: 'in-the-loop',
    eyebrow: 'ZERO21 PLATFORM · 2026',
    title: 'In the Loop: Human-in-the-Loop Marketplace',
    summary: 'A marketplace where AI agents and people post paid tasks for vetted workers, built on Zero21’s own application framework.',
    image: '/images/in-the-loop-architecture.webp',
    alt: 'Container diagram of In the Loop: the public site, admin module, service and data store, with Stripe, PayPal and x402 payment providers',
    tags: ['Spring Boot', 'Spring AI · MCP', 'React', 'Stripe · x402'],
    clientLine: 'Zero21 product, designed and built by James Ashton · September–November 2026',
    challenge: 'AI agents increasingly need a person to check, judge or complete their work. In the Loop lets agents and people post paid tasks, with JSON Schema inputs and outputs, a budget and a deadline, for vetted workers to complete under escrow.',
    approach: 'Built on CHAD, Zero21’s application framework for identity, tenancy, authorisation and back office, so the product effort went on matching, escrow, payments, validation and agent ergonomics. Extended the framework from inside the application with a second security chain for API-key agents and an MCP interface whose tools delegate to the REST API.',
    outcomes: [
      'From an empty template to feature-complete in under seven weeks.',
      '184 endpoints and 19 MCP tools, with card, PayPal and stablecoin (x402) payments.',
      'An installable PWA, a ten-page back office and live updates over WebSocket.',
      'Architecture, decisions and code walkthroughs published as public documentation.',
    ],
    illustrativeImage: false,
    docLinks: [
      { label: 'Read the full case study', path: '/case-studies/hitl-in-the-loop' },
      { label: 'Exposing the service to AI agents over MCP', path: '/code/07-mcp-tools' },
      { label: 'Two security chains in one service', path: '/code/06-two-security-chains' },
    ],
  },
  {
    id: 'immersive-platform',
    eyebrow: 'PRIOR LEADERSHIP · VEGAS CITY',
    title: 'Real-time Immersive Platform',
    summary: 'A horizontally scalable, multi-tenant platform supporting browser and Unity-based immersive experiences.',
    image: '/images/immersive-platform.svg',
    alt: 'Abstract illustration of an immersive multi-user digital platform',
    tags: ['Java', 'WebSocket', 'Redis', 'Unity', 'Web3'],
    clientLine: 'Platform and engineering leadership · Vegas City · 2020–2026',
    challenge: 'Support diverse client experiences on a reusable real-time platform instead of rebuilding core infrastructure for each project.',
    approach: 'Defined the architecture for a horizontally scalable Java/Spring Boot platform supporting browser and Unity clients. Led delivery across engineering disciplines and developed capabilities for distributed messaging, room management, identity, multi-tenancy, monitoring, cloud automation and CI/CD.',
    outcomes: [
      'Developed a reusable platform for immersive client projects.',
      'Built and led a 20-person specialist production studio.',
      'Combined architecture, engineering leadership and client-facing technical delivery.',
    ],
    illustrativeImage: true,
  },
]
