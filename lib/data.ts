export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "Home", href: "#hero" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

// ─── Stats ────────────────────────────────────────────────────────────────────
export interface Stat {
  value: string;
  label: string;
}

export const stats: Stat[] = [
  { value: "200+", label: "Projects Delivered" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "50+", label: "Expert Engineers" },
  { value: "12+", label: "Years of Experience" },
];

// ─── Services ─────────────────────────────────────────────────────────────────
export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  tags: string[];
}

export const services: Service[] = [
  {
    id: "ai-development",
    icon: "Sparkles",
    title: "AI & ML Development",
    description:
      "Custom AI models, LLM integrations, and intelligent automation pipelines that transform your business operations and unlock new revenue streams.",
    tags: ["LLMs", "NLP", "Computer Vision", "MLOps"],
  },
  {
    id: "web-apps",
    icon: "Layout",
    title: "Web Application Development",
    description:
      "Scalable, performant web applications built with modern frameworks. From SaaS platforms to enterprise portals, we ship products that scale.",
    tags: ["React", "Next.js", "Node.js", "PostgreSQL"],
  },
  {
    id: "mobile-apps",
    icon: "Activity",
    title: "Mobile App Development",
    description:
      "Cross-platform and native mobile experiences for iOS and Android. Beautiful, fast, and intuitive apps your users will love.",
    tags: ["React Native", "Flutter", "Swift", "Kotlin"],
  },
  {
    id: "ui-ux",
    icon: "Star",
    title: "UI/UX Design",
    description:
      "Research-driven design that converts. We craft pixel-perfect interfaces backed by user research, prototyping, and iterative testing.",
    tags: ["Figma", "Design Systems", "Prototyping", "User Research"],
  },
  {
    id: "cloud",
    icon: "Upload",
    title: "Cloud & DevOps",
    description:
      "Robust cloud infrastructure, CI/CD pipelines, and DevOps practices that ensure your product is always available, secure, and cost-efficient.",
    tags: ["AWS", "GCP", "Docker", "Kubernetes"],
  },
  {
    id: "qa",
    icon: "Check",
    title: "QA & Testing",
    description:
      "Comprehensive quality assurance including automated testing, performance benchmarking, and security audits to ship with confidence.",
    tags: ["Cypress", "Jest", "Playwright", "Load Testing"],
  },
];

// ─── Process Steps ────────────────────────────────────────────────────────────
export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: "Discovery & Strategy",
    description:
      "We deep-dive into your business goals, user needs, and technical landscape to craft a clear product roadmap and architecture blueprint.",
  },
  {
    step: 2,
    title: "Design & Prototyping",
    description:
      "Our designers create high-fidelity wireframes and interactive prototypes, validated with real users before a single line of code is written.",
  },
  {
    step: 3,
    title: "Agile Development",
    description:
      "Two-week sprints with daily standups, continuous integration, and transparent progress tracking keep you in control at every stage.",
  },
  {
    step: 4,
    title: "QA & Launch",
    description:
      "Rigorous automated and manual testing, performance optimization, and a smooth zero-downtime deployment to production.",
  },
  {
    step: 5,
    title: "Growth & Support",
    description:
      "Post-launch monitoring, iterative feature releases, and dedicated support ensure your product keeps improving and scaling.",
  },
];

// ─── Why Choose Us ────────────────────────────────────────────────────────────
export interface WhyItem {
  icon: string;
  title: string;
  description: string;
}

export const whyItems: WhyItem[] = [
  {
    icon: "Sparkles",
    title: "AI-First Mindset",
    description:
      "Every solution we build is designed with AI augmentation in mind — from smart recommendations to automated workflows.",
  },
  {
    icon: "Clock",
    title: "On-Time Delivery",
    description:
      "We have a 96% on-time delivery record. Our agile process and transparent communication eliminate surprises.",
  },
  {
    icon: "Lock",
    title: "Enterprise Security",
    description:
      "SOC 2 compliant practices, end-to-end encryption, and rigorous security audits protect your data and your users.",
  },
  {
    icon: "Star",
    title: "Top 1% Talent",
    description:
      "Our engineers and designers are vetted through a rigorous 5-stage process — only the best join the Datics team.",
  },
  {
    icon: "Activity",
    title: "Scalable Architecture",
    description:
      "We build for growth. Our cloud-native architectures handle 10x traffic spikes without breaking a sweat.",
  },
  {
    icon: "Heart",
    title: "Long-Term Partnership",
    description:
      "We're not a vendor — we're a partner. 80% of our clients have been with us for 3+ years.",
  },
];

// ─── Case Studies ─────────────────────────────────────────────────────────────
export interface CaseStudy {
  id: string;
  category: string;
  title: string;
  description: string;
  result: string;
  image: string;
  tags: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    id: "fintech-ai",
    category: "FinTech",
    title: "AI-Powered Fraud Detection Platform",
    description:
      "Built a real-time fraud detection engine for a leading digital bank, processing 2M+ transactions daily with 99.7% accuracy.",
    result: "↓ 87% fraud losses",
    image: "https://d3lkc3n5th01x7.cloudfront.net/wp-content/uploads/2024/08/01013705/AI-agents-for-fraud-detection.png",
    tags: ["AI/ML", "Python", "AWS", "React"],
  },
  {
    id: "healthtech",
    category: "HealthTech",
    title: "Telehealth & Patient Management App",
    description:
      "End-to-end telehealth platform connecting 50,000+ patients with doctors via video, chat, and AI-assisted diagnostics.",
    result: "↑ 3x patient engagement",
    image: "https://www.scnsoft.com/images-for-demo/telehealth.png",
    tags: ["React Native", "Node.js", "HIPAA", "WebRTC"],
  },
  {
    id: "ecommerce",
    category: "E-Commerce",
    title: "Personalized Shopping Experience Engine",
    description:
      "Rebuilt a legacy e-commerce platform with an AI recommendation engine, reducing cart abandonment by 42%.",
    result: "↑ 58% conversion rate",
    image: "https://www.optimizely.com/contentassets/48b1818a95734e5ca43aff96340aac28/personalization-engine-components.png",
    tags: ["Next.js", "ML", "Elasticsearch", "GCP"],
  },
  {
    id: "logistics",
    category: "Logistics",
    title: "Smart Fleet & Route Optimization",
    description:
      "Developed an intelligent logistics platform with real-time GPS tracking and ML-based route optimization for a 500-truck fleet.",
    result: "↓ 31% fuel costs",
    image: "https://fleetrabbit.com/blogs/manage-post-2k26/uploads/smart-route-suggestions-dispatch.png",
    tags: ["React", "Python", "Google Maps API", "IoT"],
  },
];

// ─── Testimonials ─────────────────────────────────────────────────────────────
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Sarah Mitchell",
    role: "CTO",
    company: "NovaPay",
    avatar: "https://m.media-amazon.com/images/S/pv-target-images/1c262c8abf41dee6aab44522dd1515a622c2d15744c1a7d1f95eb4879cec4712._SX300_.jpg",
    quote:
      "Datics AI transformed our fraud detection capabilities in just 4 months. Their AI team is world-class — they understood our domain deeply and delivered beyond expectations.",
    rating: 5,
  },
  {
    id: "t2",
    name: "James Okafor",
    role: "CEO",
    company: "MedConnect",
    avatar: "https://achiya.org/wp-content/uploads/writers/james-okafor-4d4bc7.webp",
    quote:
      "The telehealth platform they built for us is flawless. On-time, on-budget, and the UX is something our patients genuinely love. We've renewed our contract three times.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Priya Sharma",
    role: "VP of Product",
    company: "ShopSphere",
    avatar: "https://directory.uthscsa.edu/sites/directory/files/sharma_priya.jpg",
    quote:
      "Their recommendation engine boosted our revenue by 40% in Q1. The team is proactive, communicative, and technically exceptional. Highly recommend.",
    rating: 5,
  },
  {
    id: "t4",
    name: "David Chen",
    role: "Head of Engineering",
    company: "FleetLogix",
    avatar: "https://m.media-amazon.com/images/M/MV5BODYzNTU2MzktZmFjYy00ODc0LWFjYmMtY2Q4OWU1ZmU3ZDRjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    quote:
      "We've worked with many agencies, but Datics AI stands apart. Their architecture decisions are thoughtful, their code quality is superb, and they truly care about outcomes.",
    rating: 5,
  },
];

// ─── Tech Stack ───────────────────────────────────────────────────────────────
export interface TechItem {
  name: string;
  logo: string;
}

export const techStack: TechItem[] = [
  { name: "React", logo: "/images/tech-logo-react.png" },
  { name: "Next.js", logo: "/images/tech-logo-nextjs.png" },
  { name: "Python", logo: "/images/tech-logo-python.png" },
  { name: "TypeScript", logo: "/images/tech-logo-typescript.png" },
  { name: "AWS", logo: "/images/tech-logo-aws.png" },
  { name: "Google Cloud", logo: "/images/tech-logo-google-cloud.png" },
  { name: "Docker", logo: "/images/tech-logo-docker.png" },
  { name: "Kubernetes", logo: "/images/tech-logo-kubernetes.png" },
  { name: "TensorFlow", logo: "/images/tech-logo-tensorflow.png" },
  { name: "OpenAI", logo: "/images/tech-logo-openai.png" },
  { name: "PostgreSQL", logo: "/images/tech-logo-postgresql.png" },
  { name: "Figma", logo: "/images/tech-logo-figma.png" },
];

// ─── Pricing ──────────────────────────────────────────────────────────────────
export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted: boolean;
  cta: string;
}

export const pricingPlans: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    price: "$4,999",
    period: "/ month",
    description: "Perfect for startups and early-stage products needing a dedicated small team.",
    features: [
      "2 dedicated engineers",
      "1 UI/UX designer",
      "Weekly sprint reviews",
      "Slack & email support",
      "Basic CI/CD setup",
      "Monthly performance report",
    ],
    highlighted: false,
    cta: "Get Started",
  },
  {
    id: "growth",
    name: "Growth",
    price: "$12,999",
    period: "/ month",
    description: "For scaling companies that need a full-stack team and AI capabilities.",
    features: [
      "5 dedicated engineers",
      "1 AI/ML specialist",
      "2 UI/UX designers",
      "1 QA engineer",
      "Daily standups",
      "Advanced DevOps & cloud",
      "Priority support (24/7)",
      "Bi-weekly strategy calls",
    ],
    highlighted: true,
    cta: "Start Growing",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Tailored engagement for large organizations with complex requirements.",
    features: [
      "Dedicated team of 10+",
      "Embedded AI architects",
      "On-site workshops",
      "SLA guarantees",
      "SOC 2 compliance support",
      "White-glove onboarding",
      "Dedicated account manager",
      "Custom reporting & analytics",
    ],
    highlighted: false,
    cta: "Contact Sales",
  },
];

// ─── FAQ ──────────────────────────────────────────────────────────────────────
export interface FAQItem {
  question: string;
  answer: string;
}

export const faqItems: FAQItem[] = [
  {
    question: "How quickly can you start on my project?",
    answer:
      "We typically kick off new projects within 1–2 weeks of signing. Our onboarding process is streamlined — we'll have a discovery call, finalize the scope, and assemble your dedicated team rapidly.",
  },
  {
    question: "Do you work with early-stage startups?",
    answer:
      "Absolutely. We love working with startups and have helped dozens go from idea to funded product. We offer flexible engagement models and can work within startup budgets.",
  },
  {
    question: "What makes Datics AI different from other agencies?",
    answer:
      "Our AI-first approach, top-tier talent, and long-term partnership mindset set us apart. We don't just build software — we help you build a competitive advantage through intelligent technology.",
  },
  {
    question: "How do you handle intellectual property?",
    answer:
      "All code, designs, and deliverables are 100% yours. We sign comprehensive IP assignment agreements before any work begins, ensuring full ownership transfers to you.",
  },
  {
    question: "Can you integrate AI into my existing product?",
    answer:
      "Yes — AI augmentation is one of our specialties. We assess your existing stack, identify high-impact AI integration points, and implement solutions with minimal disruption to your current operations.",
  },
  {
    question: "What is your typical project timeline?",
    answer:
      "MVPs typically take 8–12 weeks. Full-scale products range from 3–6 months depending on complexity. We provide detailed timelines during the discovery phase.",
  },
  {
    question: "Do you offer post-launch support?",
    answer:
      "Yes. All our plans include post-launch support. We offer ongoing maintenance, monitoring, and iterative development to ensure your product continues to perform and evolve.",
  },
];

// ─── Social Links ─────────────────────────────────────────────────────────────
export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}

export const socialLinks: SocialLink[] = [
  { label: "Twitter", href: "https://twitter.com", icon: "Twitter" },
  { label: "LinkedIn", href: "https://linkedin.com", icon: "Linkedin" },
  { label: "GitHub", href: "https://github.com", icon: "Github" },
];

// ─── Footer Links ─────────────────────────────────────────────────────────────
export interface FooterSection {
  title: string;
  links: { label: string; href: string }[];
}

export const footerSections: FooterSection[] = [
  {
    title: "Services",
    links: [
      { label: "AI Development", href: "#services" },
      { label: "Web Applications", href: "#services" },
      { label: "Mobile Apps", href: "#services" },
      { label: "UI/UX Design", href: "#services" },
      { label: "Cloud & DevOps", href: "#services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#" },
      { label: "Case Studies", href: "#case-studies" },
      { label: "Careers", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Press Kit", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "#" },
      { label: "API Reference", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookie Policy", href: "#" },
    ],
  },
];