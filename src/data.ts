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
  images: {
    mobile: string[]
    web?: string[]
  }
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
    images: {
      mobile: [
        '/images/projects/brighter-app/mobile-1.webp',
        '/images/projects/brighter-app/mobile-2.webp',
        '/images/projects/brighter-app/mobile-3.webp',
      ],
      web: [
        '/images/projects/brighter-app/web-1.png',
        '/images/projects/brighter-app/web-2.png',
      ]
    },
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
    images: {
      mobile: ['/images/projects/mythings/mobile-1.webp',
        '/images/projects/mythings/mobile-2.webp',
        '/images/projects/mythings/mobile-3.webp'
      ],
      web: [
        '/images/projects/mythings/web-1.webp',
        '/images/projects/mythings/web-2.webp'
      ]
    },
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
    images: {
      mobile: ['/images/projects/flagup/mobile-1.webp',
        '/images/projects/flagup/mobile-2.webp',
        '/images/projects/flagup/mobile-3.webp'
      ],
      web: [
        '/images/projects/flagup/web-1.webp',
        '/images/projects/flagup/web-2.webp'
      ]
    },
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
    images: {
      mobile: ['/images/projects/fleetyes/mobile-1.webp',
        '/images/projects/fleetyes/mobile-2.webp',
        '/images/projects/fleetyes/mobile-3.webp'
      ],
      web: [
        '/images/projects/fleetyes/web-1.webp',
        '/images/projects/fleetyes/web-2.webp'
      ]
    },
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
    images: {
      mobile: ['/images/projects/farminguk/mobile-1.webp'],
      web: ['/images/projects/farminguk/web-1.webp']
    },
  },
]

export const skills = [
  { group: 'Mobile', items: ['Flutter', 'Dart', 'GetX', 'Provider', 'Riverpod', 'Firebase'] },
  { group: 'Frontend', items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Vite'] },
  { group: 'Backend & data', items: ['Node.js', 'Express.js', 'REST APIs', 'GraphQL', 'PostgreSQL'] },
  { group: 'Cloud & delivery', items: ['AWS EC2', 'Docker', 'GitHub Actions', 'CodeMagic', 'Nginx', 'Linux'] },
]
