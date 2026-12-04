// All project content and images come from behance.net/kehindekehinde.
// Images load from Behance's CDN. Run `npm run fetch-images` to copy them into
// /public/work and set USE_LOCAL_IMAGES to true to serve them from your own domain.
export const USE_LOCAL_IMAGES = false

const CDN = 'https://mir-s3-cdn-cf.behance.net'
export const mod = (file, size = 'max_1200') =>
  USE_LOCAL_IMAGES ? `/work/${file}` : `${CDN}/project_modules/${size}/${file}`
export const cover = (file) =>
  USE_LOCAL_IMAGES ? `/work/cover-${file}` : `${CDN}/projects/max_808/${file}`

export const projects = [
  {
    slug: 'foodlum-app',
    name: 'Foodlum',
    kind: 'Food ordering app and payment flow',
    category: 'Mobile',
    year: '2022 – now',
    role: 'Product designer',
    accent: '#e2574c',
    cover: 'de5b73154986715.Y3JvcCw4OTQsNzAwLDI1Miww.png',
    tagline: 'Ordering a meal and paying for it in fewer taps than it takes to decide what to eat.',
    overview:
      'Foodlum is a food ordering and delivery app for a quick-service restaurant. I designed the customer experience end to end: browsing the menu, building an order, paying, and following the delivery.',
    did: [
      'User flows and wireframes for ordering, checkout and tracking',
      'A payment solution built into the ordering flow',
      'High-fidelity concepts in Figma and Adobe XD, imagery in Photoshop',
      'Handoff and design review with the engineering team',
    ],
    tools: ['Figma', 'Adobe XD', 'Photoshop'],
    fields: ['Interaction design', 'UI/UX', 'Product design'],
    images: [
      '186188154986715.63d313a02fbf2.png',
      '46b3a1154986715.63d313a030b06.png',
      '508990154986715.63d313a031b09.png',
      '961ad6154986715.63d313a03308a.png',
      '4fa38a154986715.63d313a034863.png',
      'c5eb67154986715.63d313a035706.png',
      { file: 'c68ea4154986715.63d313a0366a1.png', size: 'max_1200', tall: 3537 },
      '5089eb154986715.63d313a03762a.png',
      'afbce3154986715.63d313a038507.png',
      '4d2e49155130535.634ee6005b46b.png',
    ],
    links: [
      { label: 'Case study on Behance', href: 'https://www.behance.net/gallery/154986715/Food-Ordering-App' },
      { label: 'Prototype screens', href: 'https://www.behance.net/gallery/155130535/Food-Ordering-App' },
    ],
  },
  {
    slug: 'savetown',
    name: 'Savetown',
    kind: 'Savings toward owning a home',
    category: 'Mobile',
    year: '',
    role: 'Product designer',
    accent: '#d9f05a',
    cover: '5557d0200666627.6666cda473ddb.jpg',
    tagline: 'Start saving towards owning your dream home.',
    overview:
      'Savetown helps people save steadily toward buying a home, on the web and on mobile. The work covered the information architecture of a savings product and the interface on both platforms.',
    did: ['Information architecture for the savings journey', 'Responsive web app and mobile app screens', 'One visual language shared across both platforms'],
    tools: ['Figma'],
    fields: ['Web design', 'UI/UX', 'Information architecture'],
    images: [{ file: '4ce27a200666627.666afb6990bce.png', size: 'max_1200', tall: 6699 }, { file: '0aa569200666627.666afb69912c8.png', size: 'max_1200', tall: 11389 }],
    links: [{ label: 'Case study on Behance', href: 'https://www.behance.net/gallery/200666627/Savetown-Web-Mobile-App' }],
  },
  {
    slug: 'affiniti-mart',
    name: 'Affiniti-Mart',
    kind: 'Commerce web app and dashboards',
    category: 'Dashboard',
    year: '',
    role: 'Product designer',
    accent: '#1f4f4a',
    cover: '97fc71201720357.Y3JvcCwxNDAwLDEwOTUsMCwxMDIxMg.png',
    tagline: 'A storefront for shoppers and the dashboards that run it.',
    overview:
      'Affiniti-Mart is an online marketplace with a shopper-facing web app and the dashboards behind it. I designed product listings, filtering and the admin views, and checked them with usability tests.',
    did: ['Product listing, filtering and product detail pages', 'Dashboards for managing the store', 'Usability testing with Usability Hub', 'Illustration and assets in Adobe Illustrator'],
    tools: ['Figma', 'Adobe Illustrator', 'Usability Hub'],
    fields: ['Product design', 'Interaction design', 'Architecture'],
    images: [{ file: '068079201720357.6679c72d9af5f.png', size: 'max_1200', tall: 18448 }],
    links: [{ label: 'Case study on Behance', href: 'https://www.behance.net/gallery/201720357/AFFINITI-MART-WEB-APP-DASHBOARDS' }],
  },
  {
    slug: 'scimitar-gsl',
    name: 'Scimitar GSL',
    kind: 'Company website redesign',
    category: 'Web',
    year: '2021',
    role: 'UI/UX designer and developer',
    accent: '#c3352b',
    cover: '3b730f200665613.6666ca130abe6.jpg',
    tagline: 'A clearer website, designed in Figma and built in WordPress.',
    overview:
      'A redesign of Scimitar Global Service Limited’s website. I cut back the content, rebuilt the structure, and built the new site myself.',
    did: ['Content audit and a simpler information architecture', 'Redesign in Figma, with a clickable prototype', 'Built and launched in WordPress', 'Engagement rose 7.5% after launch'],
    tools: ['Figma', 'WordPress'],
    fields: ['Web design', 'UI/UX', 'Interaction design'],
    stat: { value: '+7.5%', label: 'engagement after relaunch' },
    images: ['5df5bb200665613.666dbb27d3354.png', { file: '0b297b200665613.666c97c160eb3.png', size: 'max_1200', tall: 14826 }, 'b1f9be200665613.666d768432ea0.png'],
    links: [
      { label: 'Case study on Behance', href: 'https://www.behance.net/gallery/200665613/SGSL-WEBSITE-REDESIGN' },
      { label: 'Figma prototype', href: 'https://www.figma.com/proto/0OyCUZvREJFygxz008trpd/SGSL-WEB-REDESIGN' },
    ],
  },
  {
    slug: 'telwell',
    name: 'Telwell',
    kind: 'Medical appointment app',
    category: 'Mobile',
    year: '',
    role: 'Product designer',
    accent: '#2f5bea',
    cover: '623beb200665963.6666cae589e9e.jpg',
    tagline: 'Make appointments easily.',
    overview:
      'Telwell lets patients find a doctor by specialty and book an appointment from their phone or tablet, then keep track of what is coming up.',
    did: ['Search by specialty and doctor profiles', 'Booking and upcoming-appointment flows', 'Phone and tablet layouts'],
    tools: ['Figma'],
    fields: ['Interaction design', 'UI/UX'],
    images: ['11ba1c200665963.6666cae6437b1.png', '4692bd200665963.6666cae6429be.png', '5b70ca200665963.6666cae644863.png', '367410200665963.6666cae6440e2.png', '913258200665963.6666cae643082.png'],
    links: [{ label: 'Case study on Behance', href: 'https://www.behance.net/gallery/200665963/Telwell-App' }],
  },
  {
    slug: 'eventverse',
    name: 'EventVerse',
    kind: 'Event discovery app',
    category: 'Mobile',
    year: '',
    role: 'Product designer',
    accent: '#6b3fd4',
    cover: 'c937ed200665453.6666c9943d65a.jpg',
    tagline: 'Everything is an event.',
    overview: 'EventVerse is a mobile app for finding events, getting tickets and keeping your plans in one place.',
    did: ['Event discovery and detail screens', 'Ticketing flow', 'A playful visual identity for the app'],
    tools: ['Figma'],
    fields: ['Interaction design', 'Web design', 'UI/UX'],
    images: ['c83e59200665453.6666c994bc20d.png', { file: '36ac1f200665453.6679241182bf9.png', size: 'max_1200', tall: 14811 }],
    links: [{ label: 'Case study on Behance', href: 'https://www.behance.net/gallery/200665453/EventVerse-App' }],
  },
  {
    slug: 'foodlum-web',
    name: 'Foodlum Web',
    kind: 'Restaurant website',
    category: 'Web',
    year: '2022 – now',
    role: 'Product designer',
    accent: '#e8432f',
    cover: 'f023a4200666215.6666cb871dde3.jpg',
    tagline: 'Tasty satisfaction, on a bigger screen.',
    overview: 'The website companion to the Foodlum app. It carries the same brand and lets customers browse the menu and order from a desktop or tablet.',
    did: ['Landing page and menu browsing', 'Responsive layouts for tablet and desktop', 'Visual language shared with the app'],
    tools: ['Figma'],
    fields: ['Interaction design', 'Web design', 'UI/UX'],
    images: ['3bfb5f200666215.6666cb87b2527.png', '0c563b200666215.6666cb87b31f1.png', '7f660f200666215.6666cb87b2b1c.png'],
    links: [{ label: 'Case study on Behance', href: 'https://www.behance.net/gallery/200666215/Foodlum-website' }],
  },
  {
    slug: 'anyworka',
    name: 'Anyworka',
    kind: 'Service booking web app',
    category: 'Web',
    year: '',
    role: 'Product designer',
    accent: '#1d6b5c',
    cover: '50c115200665335.6666c92e46948.jpg',
    tagline: 'Quality service, with the speed of light.',
    overview: 'Anyworka is a web app for getting skilled service work done quickly, from finding a provider to booking them.',
    did: ['Landing page and booking flow', 'Provider discovery screens', 'Desktop-first responsive UI'],
    tools: ['Figma'],
    fields: ['Interaction design', 'Web design', 'UI/UX'],
    images: ['ddd9c5200665335.6666c92edcf8a.png', 'cb9244200665335.6666c92edd839.png'],
    links: [{ label: 'Case study on Behance', href: 'https://www.behance.net/gallery/200665335/Anywoka-App' }],
  },
  {
    slug: 'ledgerlookout',
    name: 'LedgerLookout',
    kind: 'Anti-money-laundering dashboard',
    category: 'Dashboard',
    year: '2019 – 2020',
    role: 'UI/UX designer, contract',
    accent: '#253058',
    cover: '7e6aff200665075.6666c86f085b5.jpg',
    tagline: 'Compliance tools for analysts who screen names and transactions all day.',
    overview:
      'LedgerLookout builds anti-money-laundering software. I designed name screening and transaction monitoring tools, delivered for top-tier client accounts.',
    did: ['Name screening against watchlists', 'Transaction monitoring and case review', 'Dense data views designed for fast triage'],
    tools: ['Figma'],
    fields: ['Web design', 'UI/UX'],
    images: [
      { file: 'd302f3200665075.6666e0cf255cb.png', size: 'max_1200' },
      { file: 'f9a003200665075.6666c86f9fae3.png', size: 'max_632' },
      { file: 'de6c54200665075.6666c86f9f580.png', size: 'max_632' },
    ],
    links: [{ label: 'Case study on Behance', href: 'https://www.behance.net/gallery/200665075/LedgerLookout' }],
  },
  {
    slug: 'graphics',
    name: 'Graphics',
    kind: 'Brand, advertising and illustration',
    category: 'Visual',
    year: 'Ongoing',
    role: 'Graphic designer',
    accent: '#16413c',
    cover: 'cc3ce2190204425.Y3JvcCw1Njg2LDQ0NDgsMjgxLDA.png',
    tagline: 'The visual side: posters, ads, illustration and mockups.',
    overview: 'A collection of graphic design work: advertising, illustration and brand pieces, made in Photoshop, Illustrator, CorelDRAW and Figma.',
    did: ['Advertising and social graphics', 'Illustration', 'Product mockups'],
    tools: ['Photoshop', 'Illustrator', 'CorelDRAW', 'Figma'],
    fields: ['Graphic design', 'Illustration', 'Advertising'],
    images: [{ file: '216ce9190204425.65b7aa7b4f44e.png', size: '1400' }],
    links: [{ label: 'Portfolio on Behance', href: 'https://www.behance.net/gallery/190204425/Graphics-Design-Portfolio' }],
  },
]

export const imageSrc = (img) => (typeof img === 'string' ? mod(img) : mod(img.file, img.size))
export const categories = ['All', 'Mobile', 'Web', 'Dashboard', 'Visual']

export const jobs = [
  { years: '2022 – now', company: 'Foodlum Inc', role: 'Product designer', mode: 'Remote', body: 'Designed the food ordering and delivery app for a quick-service restaurant: user flows, wireframes and concept designs in Figma and Adobe Illustrator.', slug: 'foodlum-app' },
  { years: '2020 – now', company: 'VigiLearn Group', role: 'UI/UX designer', mode: 'Contract', body: 'Ran more than 50 user interviews and questionnaires, designed the app’s onboarding flow, and worked with developers, data analysts and designers.' },
  { years: 'Feb – Sep 2021', company: 'Scimitar Global Service', role: 'UI/UX designer and developer', mode: 'Hybrid', body: 'Redesigned the company website in Figma and built it in WordPress. Streamlined the content; engagement rose 7.5%.', slug: 'scimitar-gsl' },
  { years: '2019 – 2020', company: 'LedgerLookout', role: 'UI/UX designer', mode: 'Contract', body: 'Designed anti-money-laundering tools, including name screening and transaction monitoring, for top-tier clients.', slug: 'ledgerlookout' },
]

export const steps = [
  ['Discover', 'Interviews, questionnaires and a look at the data. I find out who is stuck and where.'],
  ['Ideate', 'User journeys and flows on a canvas, so the team can argue about the shape before the pixels.'],
  ['Design', 'Wireframes to high fidelity in Figma, with components the engineers can actually build.'],
  ['Test', 'Usability sessions on prototypes, then fixes. Repeat until the flow is boring to watch.'],
]

export const skills = [
  ['User research', 'Interviews, surveys and synthesis that end in decisions, not decks.'],
  ['User journeys', 'Maps and flows that show the whole path, including the unhappy ones.'],
  ['Interaction design', 'Information architecture and interaction for complex products.'],
  ['Web design and build', 'Responsive sites and web apps, built as well as drawn.'],
  ['Usability testing', 'Moderated sessions on prototypes, with fixes the same week.'],
  ['Graphic design', 'Illustration and visual identity when a product needs a voice.'],
]

export const tools = ['Figma', 'FigJam', 'Adobe XD', 'Illustrator', 'Photoshop', 'CorelDRAW', 'Usability Hub', 'WordPress', 'HTML & CSS', 'JavaScript', 'React']

export const contact = {
  email: 'kehindekehinde84@gmail.com',
  phone: '+234 903 445 4760',
  phoneHref: 'tel:+2349034454760',
  linkedin: 'https://www.linkedin.com/in/kehinde-kehinde-webicraft/',
  behance: 'https://www.behance.net/kehindekehinde',
  cv: '/images/kkehindeResume.pdf',
}
