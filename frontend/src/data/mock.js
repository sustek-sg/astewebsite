import {
  Brain, BarChart3, HeartPulse, Layers, ShieldCheck, Users, Clock,
  Award, Building2, Truck, Heart, ShoppingBag, Leaf,
  TrendingUp, Timer, FileCheck, Play,
  Cpu, Database, Factory, Anchor, HandHeart, Package
} from "lucide-react";

export const NAV_LINKS = [
  { label: "Solutions", href: "#pillars" },
  { label: "Industries", href: "#industries" },
  { label: "Results", href: "#proof" },
  { label: "Why Asterisk", href: "#advantage" },
  { label: "Technology", href: "#stack" },
];

export const HERO = {
  headline: "AI-Driven Digital Transformation for SMEs",
  headlineSuffix: "Built for Real Operations",
  subheadline:
    "From ERP and CRM to AI Design and Long-Term Care Billing, we turn complexity into scalable, intelligent systems.",
  primaryCTA: { label: "Book a Strategy Consultation", href: "/consultation" },
  secondaryCTA: { label: "Explore Solutions", href: "#pillars" },
};

export const TRUST_ITEMS = [
  { icon: Clock, value: "38+", label: "Years Established" },
  { icon: ShieldCheck, value: "Microsoft", label: "Cloud Solution Provider" },
  { icon: Users, value: "5,000+", label: "Licensed Users" },
  { icon: HeartPulse, value: "Specialists", label: "in Long-Term Care Systems" },
];

export const PILLARS = [
  {
    id: "ai-design",
    icon: Brain,
    tagline: "Pillar 1",
    headline: "Build AI Solutions Without Building an AI Department",
    description:
      "Our AI Design Factory helps SMEs prototype, test, and deploy automation and intelligence fast — without enterprise-scale overhead.",
    useCases: [
      "AI-driven reporting dashboards",
      "Predictive inventory models",
      "Intelligent CRM scoring",
      "Automated compliance workflows",
      "AI-enhanced billing analytics",
    ],
    cta: "Explore AI Design Factory",
    color: "#308795",
  },
  {
    id: "data-science",
    icon: BarChart3,
    tagline: "Pillar 2",
    headline: "From Raw Data to Board-Level Insights in Weeks — Not Years",
    description:
      "Most SMEs collect data. Few use it strategically. We accelerate adoption of business intelligence and predictive analytics using Microsoft Power BI, automation, and structured data frameworks.",
    useCases: [
      "Executive dashboards in 30 days",
      "Forecasting models for demand planning",
      "Financial performance intelligence",
      "KPI-driven operational insights",
    ],
    cta: "Start Your Data Science Journey",
    color: "#7EA13E",
  },
  {
    id: "ltc-billing",
    icon: HeartPulse,
    tagline: "Core Focus",
    headline: "The Digital Backbone for Long-Term Care Providers",
    description:
      "Specialised Patient Accounting & Billing for Nursing Homes and Home Care Operators.",
    challenges: [
      "Complex billing cycles",
      "Subsidy reconciliation",
      "Government compliance",
      "Manual revenue leakages",
    ],
    solutions: [
      "Automated patient billing workflows",
      "Integrated ERP + CRM + Finance",
      "Real-time receivables visibility",
      "AI-driven revenue optimisation",
      "Compliance-ready reporting",
    ],
    proofPoints: [
      "Designed specifically for LTC providers",
      "Tailored workflows for nursing homes",
      "Built for operational finance teams",
    ],
    cta: "Explore Patient Billing & Accounting",
    color: "#E95D54",
  },
];

export const INDUSTRIES = [
  {
    name: "Long-Term Care & Geriatric Care Solutions",
    description: "Nursing Homes & Home Care",
    icon: HeartPulse,
    featured: true,
    href: "/industries/ltc",
  },
  { name: "Retail & Distribution Solutions", description: "Retail Finance and Supply Chain", icon: ShoppingBag, href: "/industries/retail" },
  { name: "Marine & Shipping Solutions", description: "Fleet Finance, Supply Chain & Logistics", icon: Anchor, href: "/industries/marine" },
  { name: "Not-for-Profit Organisations (NPO) & Charities", description: "NPO Finance, Donor and Volunteer Management", icon: HandHeart, href: "/industries/npo" },
  { name: "Food, Beverage & Hospitality Solutions", description: "Central Kitchen, Hospitality Finance and Inventory Management", icon: Heart, href: "/industries/fnb" },
  { name: "Sustainability & ESG", description: "SME ESG Reporting & Sustainable Supply Chain", icon: Leaf, href: "/industries/esg" },
];

export const PROOF_ITEMS = [
  {
    icon: TrendingUp,
    industry: "Healthcare Operator",
    title: "Revenue Optimisation",
    description:
      "Improved billing visibility and reduced reconciliation delays by 35%.",
    metric: "35%",
    metricLabel: "Faster Reconciliation",
  },
  {
    icon: Timer,
    industry: "Distribution Company",
    title: "AI Dashboard Deployment",
    description:
      "Reduced reporting preparation time by 50% using AI dashboards.",
    metric: "50%",
    metricLabel: "Time Saved",
  },
  {
    icon: FileCheck,
    industry: "Not-for-Profit Organisation",
    title: "Automated Compliance",
    description:
      "Automated donor reporting and compliance tracking across operations.",
    metric: "100%",
    metricLabel: "Compliance Coverage",
  },
];

export const ADVANTAGES = [
  { icon: Award, title: "38+ Years of Implementation Experience" },
  { icon: ShieldCheck, title: "Microsoft Cloud Solution Provider" },
  { icon: Users, title: "Average Consultant Experience: 10+ Years" },
  { icon: HeartPulse, title: "Deep Vertical Knowledge in Long-Term Care" },
  { icon: Cpu, title: "AI-Ready Architecture" },
];

export const SME_STACK = {
  layers: [
    {
      level: 3,
      label: "Industry Modules",
      items: ["Patient Billing", "Marine Ops", "NPO", "Distribution"],
      color: "#E95D54",
      icon: Factory,
    },
    {
      level: 2,
      label: "Intelligence",
      items: ["AI Design Factory", "Data Science", "Automation"],
      color: "#E5BD77",
      icon: Brain,
    },
    {
      level: 1,
      label: "Core Systems",
      items: ["ERP", "CRM", "Finance"],
      color: "#308795",
      icon: Database,
    },
  ],
};

export const CTA_OPTIONS = [
  { label: "I Run a Nursing Home", icon: Building2, href: "#contact" },
  { label: "I Want AI for My SME", icon: Brain, href: "#contact" },
  { label: "I Need ERP/CRM", icon: Layers, href: "#contact" },
  { label: "I Want Better Reporting", icon: BarChart3, href: "#contact" },
];

export const FOOTER = {
  tagline: "Singapore SME Digital Transformation Partner since 1988.",
  links: [
    {
      heading: "Solutions",
      items: [
        { label: "AI Design Factory", href: "/data-science" },
        { label: "Data Science", href: "/data-science" },
        { label: "Patient Billing & Accounting", href: "/patient-billing" },
        { label: "ERP & CRM", href: "/erp-crm" },
      ],
    },
    {
      heading: "Company",
      items: [
        { label: "About Us", href: "/about" },
        { label: "Careers", href: "#" },
        { label: "Contact", href: "#contact" },
      ],
    },
    {
      heading: "Resources",
      items: [
        { label: "Blog", href: "#" },
        { label: "Case Studies", href: "#proof" },
        { label: "Partners", href: "#" },
      ],
    },
  ],
  contact: {
    email: "info@asterisk.com.sg",
    phone: "+65 6744 5527",
    address: "35 Tannery Road #02-07 Tannery Block Ruby Industrial Complex, Singapore 347740",
  },
  copyright: `© ${new Date().getFullYear()} Asterisk Computer Pte Ltd. All rights reserved.`,
};
