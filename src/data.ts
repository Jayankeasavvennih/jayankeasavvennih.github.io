export type Project = {
  name: string
  category: string
  summary: string
  contribution: string
  stack: string[]
  highlights: string[]
  play?: string
  appStore?: string
  featured?: boolean
  image: string
}

export const projects: Project[] = [
  {
    name: 'Brighter App',
    category: 'Solar operations · Current role',
    summary: 'A mobile application supporting field operations for a UK solar operations and maintenance business.',
    contribution: 'Focused on Flutter mobile development, user-facing workflows and API integration, collaborating with the wider team on the product.',
    stack: ['Flutter', 'Dart', 'Node.js APIs', 'PostgreSQL', 'Maps', 'Offline sync'],
    highlights: ['Preventive and corrective maintenance workflows', 'Technician operations and asset management', 'GPS and map-based plant context', 'Photo uploads and offline-friendly workflows'],
    play: 'https://play.google.com/store/apps/details?id=com.bge.eng.prod',
    featured: true,
    image: '/images/projects/brighter-app.png',
  },
  {
    name: 'MyThings',
    category: 'Asset management',
    summary: 'A mobile application for managing and tracking assets through a focused, practical mobile experience.',
    contribution: 'Handled most of the mobile application development, including screens, application flows and service integration.',
    stack: ['Flutter', 'Dart', 'GraphQL', 'REST APIs', 'Express.js', 'PostgreSQL'],
    highlights: ['Asset-focused mobile workflows', 'API integration and data handling', 'Production Android and iOS app delivery'],
    play: 'https://play.google.com/store/apps/details?id=com.mythings.app',
    appStore: 'https://apps.apple.com/in/app/mythings/id1624851591',
    featured: true,
    image: '/images/projects/brighter-app.png',
  },
  {
    name: 'FlagUp',
    category: 'Checklist · Task management',
    summary: 'A mobile task and checklist application with notifications and scheduled task capabilities.',
    contribution: 'Handled most of the Flutter mobile application implementation and integrated Firebase-powered features.',
    stack: ['Flutter', 'Dart', 'Firebase', 'Cloud Functions', 'Notifications'],
    highlights: ['Checklist and task workflows', 'Firebase integration', 'Notifications and scheduled tasks'],
    play: 'https://play.google.com/store/apps/details?id=app.flagup.com',
    appStore: 'https://apps.apple.com/in/app/flagup/id6747434333',
    featured: true,
    image: '/images/projects/brighter-app.png',
  },
  {
    name: 'FleetYes',
    category: 'Fleet management',
    summary: 'A mobile application supporting fleet-related operational workflows.',
    contribution: 'Contributed primarily to the Flutter mobile application and its user-facing functionality.',
    stack: ['Flutter', 'Dart', 'Mobile UI', 'API integration'],
    highlights: ['Mobile-first fleet workflows', 'Production app delivery'],
    play: 'https://play.google.com/store/apps/details?id=com.fleetyes.afp',
    appStore: 'https://apps.apple.com/in/app/fleetyes-afp/id6748867679',
    image: '/images/projects/brighter-app.png',
  },
  {
    name: 'FarmingUK',
    category: 'Agriculture · News',
    summary: 'A mobile news application for the UK farming and agriculture audience.',
    contribution: 'Worked on the Flutter application experience, content presentation and API-connected screens.',
    stack: ['Flutter', 'Dart', 'REST APIs', 'Offline caching'],
    highlights: ['News and content browsing', 'API-connected content screens', 'Offline-friendly reading experience'],
    play: 'https://play.google.com/store/apps/details?id=com.farminguk.agrios.android',
    appStore: 'https://apps.apple.com/in/app/farminguk/id6450222438',
    image: '/images/projects/brighter-app.png',
  },
]

export const skills = [
  { group: 'Mobile', items: ['Flutter', 'Dart', 'GetX', 'Provider', 'Riverpod', 'Firebase'] },
  { group: 'Frontend', items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Vite'] },
  { group: 'Backend & data', items: ['Node.js', 'Express.js', 'REST APIs', 'GraphQL', 'PostgreSQL'] },
  { group: 'Cloud & delivery', items: ['AWS EC2', 'Docker', 'GitHub Actions', 'CodeMagic', 'Nginx', 'Linux'] },
]
