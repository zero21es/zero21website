export const docsBaseUrl = 'https://platform-docs.zero21.cloud'
export const architectureExplorerUrl = `${docsBaseUrl}/architecture/`

export type ExpertiseId = 'architecture' | 'full-stack' | 'ai' | 'leadership'

export type DocLink = {
  path: string
  kind: 'Case study' | 'Architecture' | 'Deep dive' | 'Code walkthrough' | 'Decision record' | 'Overview'
  title: string
  summary: string
  tags: string[]
  featured?: boolean
  expertise?: ExpertiseId[]
}

export const docUrl = (path: string) => `${docsBaseUrl}${path}`

export const platformProofPoints = [
  { value: '19', label: 'services built on one shared security library' },
  { value: '15', label: 'admin modules composed into a single console' },
  { value: '184', label: 'endpoints and 19 MCP tools in In the Loop' },
  { value: '<7 wks', label: 'from empty template to feature-complete product' },
]

// Paths must match the published docs; `npm run check:docs` verifies every one.
// `featured` puts a card in the Platform section; `expertise` lists the link under those Expertise cards.
export const docLinks: DocLink[] = [
  {
    path: '/case-studies/relativenorth',
    kind: 'Case study',
    title: 'Relative North: the flagship application',
    summary: 'Three services, a Kafka Streams analytics pipeline and a trading terminal, shipped as a dedicated stack in under twelve weeks.',
    tags: ['Kafka Streams', 'STOMP', 'Multi-service'],
    featured: true,
    expertise: ['architecture', 'full-stack'],
  },
  {
    path: '/case-studies/hitl-in-the-loop',
    kind: 'Case study',
    title: 'In the Loop: a marketplace for AI agents and people',
    summary: 'Escrow, card and stablecoin payments, live updates and an MCP interface, built on the platform in under seven weeks.',
    tags: ['Spring Boot', 'React', 'MCP', 'Payments'],
    featured: true,
    expertise: ['ai', 'full-stack'],
  },
  {
    path: '/high-level-architecture',
    kind: 'Architecture',
    title: 'High-level architecture',
    summary: 'Goals, constraints, building blocks and deployment, structured on arc42 and illustrated with C4 views.',
    tags: ['arc42', 'C4', 'LikeC4'],
    featured: true,
    expertise: ['architecture'],
  },
  {
    path: '/code/07-mcp-tools',
    kind: 'Code walkthrough',
    title: 'Exposing a service to AI agents over MCP',
    summary: 'Nineteen MCP tools that delegate to the REST API, so agents get the same auth, limits and payments as people.',
    tags: ['Spring AI', 'MCP', 'x402'],
    featured: true,
    expertise: ['ai'],
  },
  {
    path: '/detailed/01-identity-and-authorisation',
    kind: 'Deep dive',
    title: 'Identity, tenancy and authorisation',
    summary: 'The domain model, policy computed and carried in signed tokens, enforcement in every service, and the threat model.',
    tags: ['JWT / JWKS', 'RBAC', 'STRIDE'],
    featured: true,
    expertise: ['architecture'],
  },
  {
    path: '/code/01-new-application',
    kind: 'Code walkthrough',
    title: 'A new application in an afternoon',
    summary: 'Two generators produce a secured service and admin module, with tests and documentation, in minutes.',
    tags: ['Scaffolding', 'Developer experience'],
    featured: true,
    expertise: ['full-stack', 'leadership'],
  },
  {
    path: '/code/08-live-websocket',
    kind: 'Code walkthrough',
    title: 'Live updates over WebSocket',
    summary: 'Authenticating a browser WebSocket, closing it when the token expires, and keeping the UI fresh.',
    tags: ['WebSocket', 'TanStack Query', 'Real-time'],
    featured: true,
    expertise: ['full-stack'],
  },
  {
    path: '/adr/',
    kind: 'Decision record',
    title: 'Architecture decision records',
    summary: 'The significant decisions behind the platform, recorded in MADR format with their trade-offs.',
    tags: ['ADR', 'MADR'],
    featured: true,
    expertise: ['architecture', 'leadership'],
  },
  {
    path: '/detailed/05-deployment-and-environments',
    kind: 'Deep dive',
    title: 'Deployment and environments',
    summary: 'How services, sites and the identity server are built, configured per environment, routed and run.',
    tags: ['Docker', 'Traefik', 'Gradle'],
    expertise: ['full-stack'],
  },
  {
    path: '/code/05-admin-module',
    kind: 'Code walkthrough',
    title: 'Writing an admin module',
    summary: 'The manifest, the SDK and the build that put an application’s back office into the shared console.',
    tags: ['React', 'Module composition'],
    expertise: ['full-stack'],
  },
  {
    path: '/',
    kind: 'Overview',
    title: 'One framework, many applications',
    summary: 'Why one platform for identity, tenancy and back office lets every new product start on day one.',
    tags: ['Platform strategy'],
    expertise: ['leadership'],
  },
]

export const featuredDocLinks = docLinks.filter((link) => link.featured)

export const docLinksFor = (id: ExpertiseId) => docLinks.filter((link) => link.expertise?.includes(id))
