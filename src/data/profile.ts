import {
  Boxes,
  Cloud,
  Network,
  Database,
  GitBranch,
  MonitorCheck,
  Server,
  Terminal,
} from 'lucide-react'

const email = 'joychoudhury123dhn@gmail.com'
export const profile = {
  name: 'Jayanto Choudhury',
  email,
  gmail: 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(email),
  phone: '+91 91109 35278',
  tel: 'tel:+919110935278',
  linkedin: 'https://www.linkedin.com/in/joyc7/',
  github: 'https://github.com/JAYANTOCHOUDHURY',
  resume: './Jayanto-Choudhury-Resume.docx',
  awsId: 'b96edc0d00094386ab2cf74cb403fa4a',
  awsVerify: 'https://cp.certmetrics.com/amazon/en/public/verify/credential',
}

export const nav = [
  'Home',
  'Projects',
  'About',
  'Skills',
  'Experience',
  'Certifications',
  'Education',
  'Contact',
]

export const skills = [
  {
    title: 'AWS infrastructure',
    icon: Cloud,
    scope: 'Hands-on training project',
    items: ['EC2', 'Auto Scaling', 'ALB', 'Amazon RDS', 'CloudWatch'],
    note: 'I distributed requests across EC2 instances behind a load balancer and separated the database. CloudWatch gave me a way to check how the resources were behaving.',
  },
  {
    title: 'CI/CD pipelines',
    icon: GitBranch,
    scope: 'Hands-on training project',
    items: ['Azure DevOps', 'Azure Repos', 'YAML', 'App Service'],
    note: 'I defined build, test and deployment stages in YAML. I added approval checks so a release can wait for review before entering a protected environment.',
  },
  {
    title: 'Networking & access',
    icon: Network,
    scope: 'AWS project and IT support',
    items: ['VPC', 'Subnets', 'Security groups', 'Network ACLs', 'IAM'],
    note: 'I configured network boundaries and service permissions in AWS. In desktop support, I traced connection issues across devices, software and local networks.',
  },
  {
    title: 'Monitoring & support',
    icon: MonitorCheck,
    scope: 'Employment and cloud training',
    items: ['Windows 10/11', 'Root cause analysis', 'CloudWatch'],
    note: 'I worked with users to isolate hardware, operating system and network faults. My AWS project extended that approach to checking infrastructure metrics.',
  },
  {
    title: 'Linux & automation',
    icon: Terminal,
    scope: 'Coursework and practice',
    items: ['Linux CLI', 'Bash', 'Jenkins', 'Git', 'GitHub'],
    note: 'I’ve studied shell commands and scripts for repeatable tasks. My practical CI/CD project used Azure DevOps, while Jenkins was part of my training.',
  },
  {
    title: 'Containers & IaC',
    icon: Boxes,
    scope: 'Foundational training',
    items: ['Docker', 'Kubernetes', 'Terraform', 'Ansible'],
    note: 'I’m building my understanding of packaging an app, running containers, defining infrastructure in code and applying configuration consistently across machines.',
  },
  {
    title: 'Hosting & databases',
    icon: Database,
    scope: 'Professional experience',
    items: ['cPanel', 'WordPress', 'MySQL', 'PHP'],
    note: 'I deployed client websites, migrated site files and databases and investigated issues after launch. This taught me to check the application and its data together.',
  },
  {
    title: 'Application integration',
    icon: Server,
    scope: 'Freelance team project',
    items: ['REST APIs', 'React', 'TypeScript', 'Kotlin', 'Vite'],
    note: 'I connected two RideBasket clients to the same service. Checking whether an update survived a refresh helped distinguish a display issue from a failed save.',
  },
]

export const roles = [
  {
    date: 'Jun 2026 — Present',
    type: 'Part-time freelance',
    name: 'Independent developer',
    place: 'RideBasket · RivalKart Logistics Pvt. Ltd.',
    copy: 'I build the Android customer app and React admin panel for a ride-booking platform. When a rider’s status changes, the admin panel needs to show the saved value after a refresh. I connected the update to the API and checked that the reloaded view reflected it.',
    impact:
      'I also troubleshoot build errors, session handling and API communication with the teammate responsible for the backend and driver app. The product is in development.',
    link: 'ridebasket',
  },
  {
    date: 'Jan 2025 — May 2026',
    type: 'Employment',
    name: 'WordPress Developer',
    place: 'MSInterface Technologies Pvt. Ltd. · New Delhi',
    copy: 'I delivered 18+ client websites, from gathering requirements to deploying through cPanel. I moved WordPress files and MySQL databases, investigated slow pages and supported clients after launch.',
    impact:
      'I also wrote PHP and JavaScript plugins for property listings and integrated Razorpay into WooCommerce stores. Supporting these features after deployment drew me towards release engineering.',
    link: 'property',
  },
  {
    date: 'Sep 2024 — Jan 2025',
    type: 'Employment',
    name: 'Desktop Support Engineer',
    place: 'Surflex Technology Pvt. Ltd. · Kolkata',
    copy: 'At the Exide Industries client site, I helped users get back to work when their Windows devices, peripherals or network connections failed. I narrowed down the cause and coordinated repairs with users and vendors.',
    impact:
      'I maintained equipment records so the support team could identify the devices involved in a request. This experience shaped how I investigate faults and explain next steps to users.',
  },
  {
    date: 'Virtual internship',
    type: 'Internship',
    name: 'AWS Cloud Virtual Internship',
    place: 'AICTE · EduSkills',
    copy: 'This was my introduction to running applications on cloud infrastructure. I later built on those fundamentals in a separate PaperLive training project using EC2, a load balancer and a managed database.',
    link: 'aws',
  },
]

export const education = [
  {
    date: '2019 — 2023',
    title: 'B.Tech in Computer Science & Engineering',
    institution: 'Bengal College of Engineering and Technology, Durgapur · MAKAUT',
    grade: '8.88 / 10 CGPA',
  },
  {
    date: '2017 — 2019',
    title: 'Class XII · Physics, Chemistry & Mathematics',
    institution: 'Indian School of Learning, Sudamdih',
    grade: '74.3%',
  },
  {
    date: 'Secondary school',
    title: 'Class X',
    institution: 'Indian School of Learning, Sudamdih',
    grade: '9.4 / 10 CGPA',
  },
]
