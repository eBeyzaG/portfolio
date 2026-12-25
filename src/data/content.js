export const profile = {
  name: 'Beyza Gürer',
  role: 'AI engineer, researcher and developer',
  location: 'İstanbul, Türkiye',
  intro:
    'I am a computer vision researcher working on deep learning for remote sensing, assessing earthquake damage from satellite and drone imagery, with work published in Remote Sensing and at IEEE SIU. Alongside the research I work with LLMs, ship my own iOS and Android apps, and am training in cyber security.',
  email: 'ebeyzagurer@gmail.com',
  github: 'https://github.com/eBeyzaG',
  githubHandle: 'eBeyzaG',
  links: [
    { label: 'GitHub', href: 'https://github.com/eBeyzaG' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/beyza-gurer' },
    { label: 'ORCID', href: 'https://orcid.org/0009-0002-9225-013X' },
  ],
}

// Skill tracks. Every item in apps, research and projects lists the tracks it
// belongs to; the Work section filters by them. A track's id is also its URL
// hash, so https://ebeyzag.github.io/portfolio/#security opens that track.
export const tracks = [
  {
    id: 'cv',
    label: 'Computer Vision',
    blurb:
      'Peer-reviewed work on deep learning for post-disaster remote sensing, and the thesis it grew out of.',
  },
  {
    id: 'ai',
    label: 'AI & LLMs',
    blurb:
      'LLM evaluation and prompting, fine-tuning language models, and the machine learning underneath.',
  },
  {
    id: 'neuro',
    label: 'Neuroscience',
    blurb:
      'Group research in computational neuroscience, analysing neural recordings and clinical datasets.',
  },
  {
    id: 'security',
    label: 'Cyber Security',
    blurb:
      'Cryptography built from scratch and then attacked, and a weekly log of hands-on security training.',
  },
  {
    id: 'mobile',
    label: 'Mobile',
    blurb:
      'Products I design, build and publish end to end, from the model on the device to the App Store listing.',
  },
]

export const apps = [
  {
    id: 'onomi',
    tracks: ['mobile', 'cv'],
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
    tracks: ['mobile'],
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
      { label: 'Website', href: 'https://att-app.web.app' },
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
    tracks: ['mobile'],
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
    tracks: ['cv'],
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
    tracks: ['cv'],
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
    tracks: ['cv'],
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

// Smaller projects and course work, shown as cards in the Work section.
export const projects = [
  {
    id: 'ppmi-sleep',
    tracks: ['neuro'],
    name: 'Parkinson’s (PPMI) group project',
    context: 'PPMI & Neuromatch partner project · in progress',
    year: '2026',
    tags: ['PPMI', 'Neuromatch'],
    links: [],
  },
  {
    id: 'neuro-novelty',
    tracks: ['neuro'],
    name: 'SST and VIP interneuron responses to image novelty',
    context: 'Neuromatch Academy · group project',
    year: '2026',
    description:
      'Analysed neural recordings from mouse visual cortex (Allen Brain Observatory) during an image change-detection task, comparing how SST and VIP inhibitory interneurons respond to novel versus familiar stimuli, and the correlation between their activity.',
    tags: ['Allen Brain Observatory', 'SST & VIP interneurons', 'Neural data analysis'],
    links: [],
  },
  {
    id: 'security-blog',
    tracks: ['security'],
    name: 'Cyber security learning log',
    context: 'Coderspace Cyber Security School',
    year: '2026',
    description:
      'A weekly write-up of the program: what the material covered, what I built or broke, and what I had to go back and reread. It started with network fundamentals and a FortiGate firewall set up in VMware.',
    tags: ['Networking', 'FortiGate', 'Firewalls'],
    links: [{ label: 'Read the blog', href: 'blog/', internal: true }],
  },
  {
    id: 'des-rsa',
    tracks: ['security'],
    name: 'DES + RSA, built and broken',
    context: 'MSc cryptography project',
    year: '2023',
    description:
      'DES and RSA implemented from scratch in Python with a PyQt5 GUI, followed by an analysis of the weaknesses in the scheme set by the assignment: a factorable modulus, deterministic per-symbol RSA that a 16-entry lookup table reverses, and a case where a cube root recovers the plaintext without the key.',
    tags: ['Python', 'Cryptography', 'Cryptanalysis'],
    links: [{ label: 'GitHub', href: 'https://github.com/eBeyzaG/DES-RSA-Hybrid-Encryption' }],
  },
  {
    id: 'badusb',
    tracks: ['security'],
    name: 'BadUSB keystroke injection',
    context: 'Hardware security project',
    description:
      'An Arduino-based USB Rubber Ducky that registers as a keyboard and runs a keystroke payload the moment it is plugged in. A trusted-looking USB stick can act on a machine with no user input, the kind of attack endpoint USB-device controls are meant to stop.',
    tags: ['Arduino', 'USB HID', 'Rubber Ducky'],
    links: [],
  },
  {
    id: 'incident-time',
    tracks: ['ai', 'security'],
    name: 'IT incident resolution time prediction',
    context: 'MSc machine learning project',
    year: '2022',
    description:
      'Cleaned a 141k-event service-desk incident log and compared six models for predicting resolution time, measured against a majority-class baseline that most of them failed to beat.',
    tags: ['scikit-learn', 'pandas', 'Incident data'],
    links: [{ label: 'GitHub', href: 'https://github.com/eBeyzaG/Incident-Resolution-Time-Prediction' }],
  },
  {
    id: 'turkish-gpt2',
    tracks: ['ai'],
    name: 'Turkish tech-support Q&A with GPT-2',
    context: 'MSc computational semantics project',
    year: '2023',
    description:
      'Built a Turkish Q&A dataset from scratch with a web scraper and fine-tuned a Turkish GPT-2 on it. A larger training set raised the hand-scored answer quality, but noisy data turned out to be the real limit.',
    tags: ['Hugging Face', 'GPT-2', 'Fine-tuning', 'Web scraping'],
    links: [{ label: 'GitHub', href: 'https://github.com/eBeyzaG/Turkish-GPT2-Tech-QA' }],
  },
  {
    id: 'adabelief',
    tracks: ['ai'],
    name: 'AdaBelief optimizer',
    context: 'MSc advanced optimization project',
    year: '2023',
    description:
      'Implemented the AdaBelief update rule in NumPy and as a PyTorch optimizer, then trained ResNet on CIFAR-10 to 88% test accuracy in 21 epochs.',
    tags: ['PyTorch', 'NumPy', 'Optimization'],
    links: [{ label: 'GitHub', href: 'https://github.com/eBeyzaG/AdaBelief-From-Scratch' }],
  },
]

export const experience = [
  {
    role: 'AI Researcher',
    org: 'Al Jazeera Media Network',
    period: 'Sept 2025 – Mar 2026',
    points: [],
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
    group: 'LLMs & NLP',
    items: ['Hugging Face Transformers', 'Prompt engineering', 'LLM evaluation', 'LLM-as-a-judge'],
  },
  {
    group: 'Deep Learning & Computer Vision',
    items: ['PyTorch', 'Detectron2', 'Flask', 'Label Studio'],
  },
  {
    group: 'Web & Mobile Development',
    items: ['React', 'React Native', 'Swift', 'Node.js'],
  },
  {
    group: 'Cyber Security',
    items: ['Networking (TCP/IP)', 'FortiGate', 'Firewall policies', 'Applied cryptography', 'VMware'],
  },
]

export const certificates = [
  {
    name: 'Cyber Security School',
    org: 'Coderspace',
    year: 'In progress',
    note: 'Started December 2026, weekly hands-on labs',
  },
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
