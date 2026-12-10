// SOMCES Company Data — extracted from the two PDFs supplied by the client

export const company = {
  name: 'SOMCES',
  full: 'Somali Consulting & Engineering Services Company',
  tagline: 'Quality Is Our Standard',
  founded: 2011,
  yearsExperience: new Date().getFullYear() - 2011,
  address:
    'Home #404, Adani Tower 2, 4th Floor, Makka Al-Mukarama Road, Hodan District, Mogadishu, Somalia',
  phones: ['+252 61 5180870', '+252 51 5180870', '+252 77 0995757'],
  emails: ['info@somces.org', 'somcescompany@gmail.com'],
  website: 'www.somces.org',
  vision:
    "To be Somalia's leading engineering and consulting firm, delivering innovative and sustainable solutions that enhance community resilience and support national development.",
  mission:
    'To provide top-notch engineering and construction-consultancy services by utilizing modern techniques, sustainable practices, and community-driven approaches, ensuring the highest quality standards for every project.',
  coreValues: [
    {
      title: 'Integrity',
      body: 'Honest, transparent, accountable consultancy to every client — from private developers to governments and UN partners.',
    },
    {
      title: 'Quality',
      body: 'Rigorous design and supervision standards on every assignment — consistent with our standard: "Quality Is Our Standard."',
    },
    {
      title: 'Sustainability',
      body: 'Energy-efficient design, water conservation, and the responsible use of local materials across every project.',
    },
    {
      title: 'Community Focus',
      body: 'Engaging clients, local communities, and government agencies so outcomes reflect real community needs.',
    },
    {
      title: 'Professionalism',
      body: 'A multi-disciplinary technical team adhering to local and international engineering standards.',
    },
  ],
  stats: [
    { value: '15+', label: 'Years in Business' },
    { value: '500+', label: 'Projects Delivered' },
    { value: '25+', label: 'Trusted Clients' },
    { value: '6', label: 'Federal States Covered' },
  ],
}

export type Service = {
  slug: string
  title: string
  short: string
  description: string
  deliverables: string[]
  icon: string
  image: string
}

export const services: Service[] = [
  {
    slug: 'building-construction',
    title: 'Building & Construction',
    short: 'Residential, commercial, schools, hospitals & markets',
    description:
      'SOMCES delivers construction solutions for residential, commercial, and public-sector developments, focusing on quality workmanship, reliable execution, and lasting results.',
    deliverables: [
      'Residential flats',
      'Commercial plazas',
      'Schools and hospitals',
      'Shopping markets',
      'Overhead and underground water tanks',
      'Housing society development',
    ],
    icon: 'Building2',
    image: '/images/projects/construction-site.jpeg',
  },
  {
    slug: 'infrastructure',
    title: 'Infrastructure & Roads',
    short: 'Transport planning, pavement, signage',
    description:
      'Our engineers provide infrastructure consultancy and road development solutions, covering transport planning, route design, and pavement rehabilitation.',
    deliverables: [
      'Transport planning',
      'Route location and planning',
      'Rehabilitation and maintenance studies',
      'Geometric and pavement design',
      'Road furniture, markings, and signage',
    ],
    icon: 'Milestone',
    image: '/images/projects/labaale-canal.jpeg',
  },
  {
    slug: 'drilling-water',
    title: 'Drilling & Water Resources',
    short: 'Borehole drilling, WASH, geophysical assessments',
    description:
      'Our team delivers water resource development and drilling services, supporting reliable water access through technical assessments, borehole construction, and water distribution systems.',
    deliverables: [
      'Borehole drilling works',
      'Rehabilitation of boreholes and shallow wells',
      'Geophysical assessments and reports',
      'Water distribution systems',
      'Emergency water supply for IDP camps',
    ],
    icon: 'Droplets',
    image: '/images/projects/el-barde-borehole.jpeg',
  },
  {
    slug: 'engineering-design-energy',
    title: 'Engineering Design & Energy Solutions',
    short: 'Architectural, structural, MEP, 3D visualization, solar & power systems',
    description:
      'We provide comprehensive engineering design and energy solutions, from architectural and structural drawings to advanced 3D visualizations, renewable energy systems, and reliable power infrastructure.',
    deliverables: [
      'Architectural plans and drawings',
      'Structural detailed drawings',
      'Mechanical & Electrical (MEP) drawings',
      'Project specifications',
      'Quantity surveying and cost estimation',
      '3D visualizations and renders',
      'Solar power system design and installation',
      'Wind power system design and installation',
      'Electrical grid design and construction',
      'Energy efficiency audits and retrofits',
      'Energy storage system design',
      'Diesel generator installation and maintenance',
      'Renewable energy feasibility studies',
    ],
    icon: 'Ruler',
    image: '/images/projects/iom-ocean-plot.jpeg',
  },
  {
    slug: 'project-management',
    title: 'Project Management & Supervision',
    short: 'Planning, scheduling, on-site supervision & QA/QC',
    description:
      'We provide professional project planning, coordination, and on-site supervision to ensure construction projects meet agreed timelines, budgets, technical specifications, and quality standards.',
    deliverables: [
      'Project planning and scheduling (CPM)',
      'Construction management',
      'On-site project supervision',
      'Quality Assurance and Control (QA/QC)',
      'Stakeholder engagement',
      'Contractor coordination',
      'Resource and budget management',
      'Progress monitoring and reporting',
      'Project handover and snagging',
    ],
    icon: 'ClipboardCheck',
    image: '/images/projects/survey-field.jpeg',
  },
]

export type Project = {
  title: string
  client: string
  year: string
  value?: string
  category: 'Water' | 'Buildings' | 'Energy' | 'Infrastructure' | 'Health' | 'Aviation' | 'Flood'
  type: 'Construction' | 'Consultancy'
  location: string
  summary: string
  image?: string
}

export const projects: Project[] = [
  {
    title: 'Central Bank Office — Structural Assessment',
    client: 'Central Bank of Somalia',
    year: 'Mar 2026',
    category: 'Buildings',
    type: 'Consultancy',
    location: 'Mogadishu',
    summary:
      'Structural assessment and engineering evaluation of the existing Central Bank office building.',
    image: '/images/projects/central-bank.jpeg',
  },
  {
    title: 'IOM Office Blocks — Rehabilitation & Upgrade',
    client: 'International Organization for Migration (IOM)',
    year: 'Jan – Mar 2026',
    category: 'Buildings',
    type: 'Construction',
    location: 'Mogadishu',
    summary:
      'Rehabilitation and upgrade of office block staircase and side protection system, CoM & CS Office Blocks, OP Compound, AAIA, Mogadishu.',
    image: '/images/projects/iom-office-blocks.jpeg',
  },
  {
    title: 'GIZ Architectural & Engineering Services',
    client: 'Deutsche Gesellschaft für Internationale Zusammenarbeit (GIZ)',
    year: 'Oct 2025 – Dec 2026',
    category: 'Buildings',
    type: 'Consultancy',
    location: 'Somalia',
    summary:
      'Framework architectural and engineering services contract supporting development programming.',
    image: '/images/projects/giz-engineering.jpeg',
  },
  {
    title: 'Mogadishu National Stadium — Sports City',
    client: 'Blue Light General Services',
    year: '2025',
    category: 'Buildings',
    type: 'Consultancy',
    location: 'Mogadishu',
    summary:
      "Engineering design and assessment for Somalia's largest sports complex: main stadium, aquatics centre, training pitches, hospitality precinct.",
    image: '/images/projects/mogadishu-stadium.jpeg',
  },
  {
    title: 'Ugaas Noor International Airport — Terminal Design',
    client: 'In-house design portfolio',
    year: '2024',
    category: 'Aviation',
    type: 'Consultancy',
    location: 'Somalia',
    summary:
      'Full terminal design including apron and aircraft-stand layout, runway design, and passenger check-in hall interior concepts.',
    image: '/images/projects/ugaas-noor-airport.jpeg',
  },
  {
    title: 'GREDO New Office Design & Supervision',
    client: 'Gargaar Relief and Development Organization',
    year: 'Jan 2024 – May 2026',
    category: 'Buildings',
    type: 'Consultancy',
    location: 'Baidoa',
    summary:
      'Architectural and engineering design plus construction supervision of GREDO new office in Baidoa.',
    image: '/images/projects/gredo-new-office.jpeg',
  },
  {
    title: 'Labaale Secondary Canals Rehabilitation',
    client: 'FAO',
    year: 'Aug 2023',
    category: 'Infrastructure',
    type: 'Construction',
    location: 'Jowhar, Hirshabelle',
    summary:
      'Rehabilitation of Labaale Secondary Canals in Jowhar — part of broader irrigation and WASH programming.',
    image: '/images/projects/labaale-canal.jpeg',
  },
  {
    title: 'Shabelle River Flood Mitigation',
    client: 'Ministry of Agriculture & Irrigation (Hirshabelle)',
    year: 'Jul – Oct 2023',
    category: 'Flood',
    type: 'Consultancy',
    location: 'Hiran & Middle Shabelle',
    summary:
      'Rapid field assessment, technical drawings, BoQs and tender documents for flood mitigation along the Shabelle River.',
    image: '/images/projects/survey-field.jpeg',
  },
  {
    title: 'JCC Tower — Design & Supervision',
    client: 'Real Estate Investment Company (RICOM)',
    year: '2023 – 2026',
    category: 'Buildings',
    type: 'Consultancy',
    location: 'Mogadishu',
    summary:
      'Consultancy service contract for the provision of engineering design and construction supervision of the JCC Tower in Mogadishu.',
    image: '/images/projects/jcc-tower.jpeg',
  },
  {
    title: 'Keysaney Hospital — Maternity & Fistula Wards',
    client: 'Somali Red Crescent Society (SRCS)',
    year: 'Dec 2022',
    category: 'Health',
    type: 'Consultancy',
    location: 'Mogadishu',
    summary:
      'Engineering drawings, BoQs and tendering documents for rehabilitation of Maternity and Fistula wards.',
    image: '/images/projects/keysaney-hospital.jpeg',
  },
  {
    title: 'IOM Ocean Plot — Electrical & Solar Optimization',
    client: 'International Organization for Migration (IOM)',
    year: 'Jan – Mar 2026',
    category: 'Energy',
    type: 'Consultancy',
    location: 'Somalia',
    summary:
      'Technical assessment and design for relocation and optimization of electrical infrastructure and solar power integration.',
    image: '/images/projects/iom-ocean-plot.jpeg',
  },
  {
    title: 'Kahda District IDP Camp — Shelter Planning',
    client: 'Human Appeal, Somalia',
    year: 'Apr – Oct 2020',
    category: 'Buildings',
    type: 'Consultancy',
    location: 'Mogadishu',
    summary:
      'Shelter technical planning for designing and budgeting a new IDP camp at Kahda District, Mogadishu.',
    image: '/images/projects/team-site.jpeg',
  },
  {
    title: 'SCAA Aden Abdulle International Airport — Rehabilitation',
    client: 'Somali Civil Aviation Authority',
    year: '2020',
    category: 'Aviation',
    type: 'Consultancy',
    location: 'Mogadishu',
    summary:
      'Engineering consulting services for rehabilitation of SCAA buildings at Aden Abdulle International Airport.',
    image: '/images/projects/airport-checkin.jpeg',
  },
  {
    title: 'CEEL Xagar Water Supply System',
    client: 'UNICEF',
    year: 'Aug 2021',
    category: 'Water',
    type: 'Construction',
    location: 'Mudug, Puntland',
    summary:
      'Drilling and equipping of boreholes and construction of water-supply system components in CEEL Xagar.',
    image: '/images/projects/power-generator.jpeg',
  },
  {
    title: 'Elevated Water & Second Borehole',
    client: 'Somali Stability Fund (SSF)',
    year: 'Dec 2019',
    category: 'Water',
    type: 'Construction',
    location: 'Somalia',
    summary:
      'Drilling, casing, capping and equipping of a second new borehole and construction of elevated water tank.',
    image: '/images/projects/ssf-water-tank.jpeg',
  },
  {
    title: 'Xumbays Borehole & Water Supply System',
    client: 'UNICEF',
    year: 'Dec 2019',
    category: 'Water',
    type: 'Construction',
    location: 'Bari, Puntland',
    summary:
      'Drilling and equipping of boreholes and construction of water-supply system components.',
    image: '/images/projects/construction-site.jpeg',
  },
  {
    title: 'El Barde Borehole Drilling & Auxiliary Works',
    client: 'UNDP',
    year: 'Apr 2018',
    category: 'Water',
    type: 'Construction',
    location: 'El Barde',
    summary:
      'Civil works including borehole drilling and auxiliary infrastructure in El Barde.',
    image: '/images/projects/el-barde-borehole.jpeg',
  },
]

export type TeamRole = {
  role: string
  focus: string
  years: string
}

export const team: TeamRole[] = [
  { role: 'Architect (Team Leader)', focus: 'Design stages & multi-disciplinary team management', years: '15+ yrs' },
  { role: 'Project Manager', focus: 'Planning, scheduling, client coordination', years: '15+ yrs' },
  { role: 'Civil Engineer', focus: 'Roads, drainage & general infrastructure', years: '15+ yrs' },
  { role: 'Structural Engineer', focus: 'Structural integrity & safety', years: '15+ yrs' },
  { role: 'Electrical Engineer', focus: 'Lighting, power distribution & safety', years: '15+ yrs' },
  { role: 'Mechanical Engineer', focus: 'HVAC & plumbing systems', years: '15+ yrs' },
  { role: 'WASH Engineer', focus: 'Water supply, sanitation & irrigation', years: '15+ yrs' },
  { role: 'Environmental Engineer', focus: 'EIA, screening, mitigation planning', years: '15+ yrs' },
  { role: 'Geotechnical Engineer', focus: 'Site investigation & soil analysis', years: '15+ yrs' },
  { role: 'Land Surveyor', focus: 'Topographical & GNSS/GPS surveys', years: '15+ yrs' },
  { role: 'Quantity Surveyor', focus: 'Cost estimation & financial planning', years: '15+ yrs' },
  { role: 'HSE Officer', focus: 'Site safety, PPE, incident reporting', years: '15+ yrs' },
  { role: 'Construction / Site Supervisor', focus: 'Day-to-day QC & contractor coordination', years: '15+ yrs' },
]

export type Client = {
  name: string
  logo: string
}

export const clients: Client[] = [
  { name: 'UNICEF', logo: '/images/clients/unicef.svg' },
  { name: 'UNDP', logo: '/images/clients/undp.png' },
  { name: 'Somalia Stability Fund', logo: '/images/clients/ssf.png' },
  { name: 'SIMAD University', logo: '/images/clients/simad.png' },
  { name: 'ICRC', logo: '/images/clients/icrc.png' },
  { name: 'SCAA', logo: '/images/clients/scaa.png' },
  { name: 'SYPD', logo: '/images/clients/sypd.png' },
  { name: 'Somali Red Crescent (SRCS)', logo: '/images/clients/srcs.png' },
  { name: 'WFP', logo: '/images/clients/wfp.png' },
  { name: 'ADRA', logo: '/images/clients/adra.png' },
  { name: 'FAO', logo: '/images/clients/fao.png' },
  { name: 'Windle International', logo: '/images/clients/windle.png' },
  { name: 'DirectAid', logo: '/images/clients/directaid.png' },
  { name: 'GREDO', logo: '/images/clients/gredo.png' },
  { name: 'RICOM', logo: '/images/clients/ricom.png' },
  { name: 'Embassy of Kenya', logo: '/images/clients/kenya-embassy.png' },
]

export const sectors = [
  {
    name: 'Real Estate & Commercial',
    experience:
      'Engineering design & construction supervision of the JCC Tower, Mogadishu, for Real Estate Investment Company (RICOM).',
    icon: 'Building',
  },
  {
    name: 'Water, Sanitation & Irrigation',
    experience:
      'Emergency water-supply and sanitation systems for IDP camps; rehabilitation of irrigation canals; solar-powered irrigation design.',
    icon: 'Droplets',
  },
  {
    name: 'Flood Mitigation & Environment',
    experience:
      'Field assessment, drawings, BoQs and tender documents for flood mitigation along the Shabelle River (Hiran & Middle Shabelle).',
    icon: 'Waves',
  },
  {
    name: 'Health Infrastructure',
    experience:
      'Drawings, BoQs and tender documents for rehabilitation of Maternity & Fistula wards at Keysaney Hospital; consultancy for five health facilities in Hiran.',
    icon: 'HeartPulse',
  },
  {
    name: 'Humanitarian Shelter & IDP',
    experience:
      'Shelter technical planning for new IDP camps at Kahda District, Mogadishu, for Human Appeal.',
    icon: 'Tent',
  },
  {
    name: 'Aviation Infrastructure',
    experience:
      'Engineering consulting for rehabilitation of SCAA buildings at Aden Abdulle International Airport; in-house airport terminal design portfolio.',
    icon: 'Plane',
  },
  {
    name: 'Institutional / NGO Offices',
    experience:
      'Architectural & engineering design and supervision of GREDO new office in Baidoa.',
    icon: 'Briefcase',
  },
  {
    name: 'Energy & Power Systems',
    experience:
      'Solar-powered irrigation and electrical-infrastructure optimization for IOM and international partners.',
    icon: 'Sun',
  },
]

export const geographicCoverage = [
  { region: 'Banaadir' },
  { region: 'Hirshabelle' },
  { region: 'South West State' },
  { region: 'Jubbaland State' },
  { region: 'Galmudug State' },
  { region: 'Puntland' },
]
