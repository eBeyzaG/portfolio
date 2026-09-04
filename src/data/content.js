export const profile = {
  name: 'Beyza Gürer',
  role: 'Computer vision researcher and mobile developer',
  location: 'İstanbul, Türkiye',
  intro:
    'I work on deep learning for remote sensing, assessing building damage from satellite and drone imagery after earthquakes. Alongside the research, I design and ship iOS and Android apps on my own.',
  email: 'ebeyzagurer@gmail.com',
  github: 'https://github.com/eBeyzaG',
  githubHandle: 'eBeyzaG',
  links: [
    { label: 'GitHub', href: 'https://github.com/eBeyzaG' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/beyza-gurer' },
    { label: 'ORCID', href: 'https://orcid.org/0009-0002-9225-013X' },
  ],
}

export const apps = [
  {
    id: 'onomi',
    name: 'Onomi',
    tagline: 'Learn English by pointing your camera at the world',
    category: 'Education',
    year: '2026',
    icon: 'https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/47/68/e0/4768e074-ee4b-8839-9e3d-07e7694af321/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/256x256bb.jpg',
    description:
      'Point the camera at anything and Onomi names it in English, shows the word in a real sentence, and adds it to your deck. Spaced repetition brings each word back days later, just before you would have forgotten it. Over 1,000 everyday objects and 10,000 example sentences, taught without translations.',
    tags: ['React Native', 'iOS', 'Computer Vision'],
    platforms: 'iOS 17.0+',
    links: [
      {
        label: 'App Store',
        href: 'https://apps.apple.com/tr/app/onomi/id6799175704',
      },
    ],
  },
  {
    id: 'att',
    name: 'att',
    tagline: 'Share files with people nearby, without swapping contacts',
    category: 'Utilities',
    year: '2025',
    icon: 'https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/84/d3/63/84d363f5-a7df-57d9-f2e4-33d6a143b627/AppIcon-0-0-1x_U007epad-0-1-85-220.png/256x256bb.jpg',
    description:
      'att finds the people around you and lets you send them documents, photos and notes instantly, with no phone number, email or username needed. Shared files clear themselves after a set period. Built for classrooms, meetings, conferences and anywhere a group needs to pass something around quickly.',
    tags: ['React Native', 'iOS', 'Android'],
    platforms: 'iOS 15.1+ · Android',
    links: [
      { label: 'Website', href: 'https://att-app.com' },
      {
        label: 'App Store',
        href: 'https://apps.apple.com/tr/app/att-app-etraf%C4%B1nla-payla%C5%9F/id6737511116',
      },
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.ebeyzagorg.att',
      },
    ],
  },
  {
    id: 'ajrup',
    name: 'AjrUp',
    tagline: 'A habit tracker for daily worship',
    category: 'Lifestyle',
    year: '2026',
    icon: 'https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/55/96/52/559652be-2eba-7457-a428-cd2e69db6008/AppIcon-0-0-1x_U007epad-0-1-85-220.png/256x256bb.jpg',
    description:
      'Set goals, track progress and build consistency one day at a time. AjrUp covers prayer times with adhan reminders, a Quran reader with a surah browser and reading timer, a dhikr counter, a fasting calendar, a sadaqah journal, streaks and a qada tracker.',
    tags: ['React Native', 'iOS'],
    platforms: 'iOS 15.1+',
    links: [
      {
        label: 'App Store',
        href: 'https://apps.apple.com/tr/app/ajrup/id6761892896',
      },
    ],
  },
]

export const research = [
  {
    id: 'insta-bda',
    type: 'Journal article',
    title:
      'Insta-BDA: Instance-Aware Building Damage Assessment and Counting via Foundation Model Fusion',
    authors: [
      'Beyza Gürer',
      'Shaaban Sahmoud',
      'Mohammed Bennamoun',
      'Farid Boussaid',
      'Ali Kishk',
    ],
    venue: 'Remote Sensing, 18(14), 2347',
    year: '2026',
    description:
      'Most damage assessment models treat the problem as semantic segmentation and return pixel maps that never separate one building from the next. Insta-BDA fuses ChangeMamba change detection with SAM3 zero-shot instance segmentation through a confidence-guided mechanism, reaching building-level assessment from pixel-level supervision alone. It cuts aggregate building count deviation from −47.06% to −34.96% while holding damage classification accuracy, and generalises better across datasets.',
    tags: ['ChangeMamba', 'SAM3', 'Instance segmentation', 'Satellite imagery'],
    links: [
      { label: 'MDPI', href: 'https://www.mdpi.com/2072-4292/18/14/2347' },
      { label: 'DOI', href: 'https://doi.org/10.3390/rs18142347' },
    ],
  },
  {
    id: 'siu-2024',
    type: 'Conference paper',
    title:
      'Damaged Building Detection from Post-Earthquake Drone Images Using Deep Learning',
    authors: ['Beyza Gürer', 'Mine Elif Karslıgil'],
    venue: '32nd Signal Processing and Communications Applications Conference (SIU)',
    year: '2024',
    description:
      'Deep learning segmentation applied to drone imagery captured after the February 6, 2023 Türkiye earthquakes, identifying and delineating damaged buildings from ultra-high-resolution aerial views.',
    tags: ['PyTorch', 'Detectron2', 'UAV imagery'],
    links: [
      {
        label: 'IEEE Xplore',
        href: 'https://ieeexplore.ieee.org/document/10601138',
      },
    ],
  },
  {
    id: 'msc-thesis',
    type: 'MSc thesis',
    title:
      'Building Damage Assessment From Post-Earthquake Drone Images Using Deep Learning Based Segmentation Methods: The Case of the February 6, 2023 Türkiye Earthquakes',
    authors: ['Beyza Gürer'],
    venue: 'Yıldız Technical University, Computer Engineering',
    year: '2024',
    description:
      'The full thesis behind the SIU paper: building and evaluating segmentation models on annotated drone and satellite imagery to identify damaged buildings after the February 6 earthquakes, including the dataset construction that made the training possible.',
    tags: ['PyTorch', 'Detectron2', 'Semantic segmentation'],
    links: [],
  },
]

export const experience = [
  {
    role: 'AI Researcher',
    org: 'Al Jazeera Media Network',
    period: 'Sept 2025 – Mar 2026',
    points: [
      'Researched state-of-the-art deep learning architectures for satellite image analysis, focused on building damage detection.',
      'Trained, fine-tuned and evaluated computer vision models on annotated geospatial datasets.',
      'Built REST APIs to serve trained models, with a frontend for prototype demonstration and internal testing.',
      'Annotated and curated raw imagery to construct the training dataset.',
    ],
  },
  {
    role: 'Researcher',
    org: 'Yıldız Technical University, BAP',
    period: 'Mar 2024 – Dec 2024',
    points: [
      'Conducted research for the project "Deep Learning-Based Detection of Damaged Buildings from Post-Earthquake Images Acquired by Unmanned Aerial Vehicles".',
    ],
  },
]

export const education = [
  {
    degree: "Master's Degree, Computer Engineering",
    org: 'Yıldız Technical University',
    period: '2022 – 2024',
    note: 'GPA 3.86',
  },
  {
    degree: "Bachelor's Degree, Computer Engineering",
    org: 'Fatih Sultan Mehmet Vakıf University',
    period: '2018 – 2022',
    note: 'GPA 3.79',
  },
]

export const skills = [
  {
    group: 'Deep Learning & Computer Vision',
    items: ['PyTorch', 'Detectron2', 'Flask', 'Label Studio'],
  },
  {
    group: 'Web & Mobile Development',
    items: ['React', 'React Native', 'Swift', 'Node.js'],
  },
]

export const certificates = [
  {
    name: 'Computational Neuroscience',
    org: 'Neuromatch Academy',
    year: '2026',
    note: '128 hours, interactive track and course project',
  },
]

export const languages = [
  { name: 'Turkish', level: 'Native' },
  { name: 'English', level: 'Proficient' },
  { name: 'Korean', level: 'Intermediate' },
  { name: 'Arabic', level: 'Intermediate' },
]
