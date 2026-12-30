import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  CalendarDays,
  ChartNoAxesColumnIncreasing,
  CheckCircle2,
  ChevronRight,
  Clock3,
  CloudCog,
  ClipboardList,
  Code2,
  Cpu,
  Download,
  Eye,
  FlaskConical,
  Gift,
  GraduationCap,
  Globe2,
  Handshake,
  HeartPulse,
  Headset,
  Layers,
  Laptop,
  ListChecks,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Monitor,
  Plane,
  Phone,
  Rocket,
  RefreshCw,
  ShoppingCart,
  ShoppingBag,
  Smartphone,
  ShieldCheck,
  Sparkles,
  Target,
  Truck,
  Zap,
  Utensils,
  UsersRound,
  Wrench,
  X,
} from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { Link, NavLink, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom'
import './App.css'

const companyName = 'C&K Global Solutions (OPC) Private Limited'
const siteUrl = 'https://ckglobals.com'
const whatsappUrl = 'https://wa.me/919985727179'

const services = [
  {
    icon: Code2,
    number: '01',
    slug: 'cpp-development',
    title: 'C++ Development & Debugging',
    description: 'Application development, troubleshooting, performance improvements, and engineering support for C++ software.',
    deliverables: ['C++ application development', 'Debugging and issue resolution', 'Performance profiling and optimization', 'Code reviews and modernization'],
    technologies: ['C++', 'Qt', 'Performance profiling', 'Automated testing'],
    outcome: 'Reliable C++ applications with improved performance, clearer code, and fewer recurring issues.',
  },
  {
    icon: Monitor,
    number: '02',
    slug: 'desktop-applications',
    title: 'Desktop Application Development',
    description: 'Custom Windows applications using C# and WPF for business and operational needs.',
    deliverables: ['C# and WPF application development', 'Business workflow automation', 'Database and system integration', 'Application enhancements'],
    technologies: ['C#', 'WPF', 'Windows applications', 'Database integrations'],
    outcome: 'Maintainable desktop software tailored to the day-to-day needs of your business.',
  },
  {
    icon: CloudCog,
    number: '03',
    slug: 'python-api-development',
    title: 'Python & API Development',
    description: 'Reliable backend applications, REST APIs, and integrations to connect your business systems.',
    deliverables: ['Python backend application development', 'REST API design and implementation', 'FastAPI services', 'Third-party integrations and backend automation'],
    technologies: ['Python', 'FastAPI', 'REST APIs', 'System integrations'],
    outcome: 'Well-structured backend services and integrations that help your applications work together.',
  },
  {
    icon: Cpu,
    number: '04',
    slug: 'ai-automation',
    title: 'AI & Automation',
    description: 'AI capabilities and automation that help improve productivity and reduce manual effort.',
    deliverables: ['AI API integration', 'Business workflow automation', 'Document and information processing', 'AI-enabled application features'],
    technologies: ['AI API integration', 'Automation workflows', 'Document processing', 'Application integration'],
    outcome: 'Practical automation that reduces repetitive effort and fits into your existing business processes.',
  },
  {
    icon: Wrench,
    number: '05',
    slug: 'software-maintenance',
    title: 'Software Maintenance & Technical Support',
    description: 'Keep your software reliable, secure, and up to date with ongoing maintenance and engineering support.',
    deliverables: ['Application troubleshooting and bug fixes', 'Existing codebase assessment', 'Performance and stability improvements', 'Technical consulting and support'],
    technologies: ['Application maintenance', 'Debugging and diagnostics', 'Performance optimization', 'Automated testing'],
    outcome: 'More dependable applications and responsive technical support as your software evolves.',
  },
]

const industrySolutions = [
  {
    slug: 'retail',
    icon: ShoppingCart,
    title: 'Retail',
    status: 'Retail POS available',
    description: 'Manage sales, inventory, and billing with a practical POS for stores.',
    workflows: ['Retail POS & billing', 'Inventory & stock control', 'GST reports & daily insights'],
    href: '/products/retail-pos',
  },
  {
    slug: 'restaurants',
    icon: Utensils,
    title: 'Restaurants',
    status: 'Under-development concept',
    description: 'Explore proposed workflows for dine-in, takeaway, and delivery businesses.',
    workflows: ['Table & order workflows', 'Kitchen Order Ticket concept', 'Proposed billing and menu workflows'],
    href: '/products/restaurant-pos',
  },
  {
    slug: 'healthcare',
    icon: HeartPulse,
    title: 'Healthcare',
    status: 'Under-development concept',
    description: 'Proposed OP billing, pharmacy, and patient workflows for clinics and hospitals.',
    workflows: ['OP billing & registration concept', 'Pharmacy and stock workflows', 'Patient records & reports concept'],
    href: '/products/hospital-billing',
  },
  {
    slug: 'manufacturing',
    icon: Wrench,
    title: 'Manufacturing',
    status: 'Custom solution',
    description: 'Custom applications and automation can be scoped around production needs.',
    workflows: ['Production & process visibility', 'Materials & inventory workflows', 'Operational reporting & integrations'],
    href: '/contact?service=general',
  },
  {
    slug: 'logistics',
    icon: Truck,
    title: 'Logistics & Distribution',
    status: 'Custom solution',
    description: 'Plan software workflows around inventory, dispatch, and delivery operations.',
    workflows: ['Order & dispatch workflows', 'Inventory and warehouse tracking', 'Delivery status visibility'],
    href: '/contact?service=general',
  },
  {
    slug: 'education',
    icon: GraduationCap,
    title: 'Education',
    status: 'Custom solution',
    description: 'Scope business software for education administration and day-to-day operations.',
    workflows: ['Student & course administration', 'Fee billing and payments', 'Reports and operations'],
    href: '/contact?service=general',
  },
]

const additionalIndustries = [
  { icon: Layers, title: 'Enterprise Applications' },
  { icon: Cpu, title: 'IT & Technology Services' },
  { icon: ShoppingBag, title: 'Wholesale & Distribution' },
  { icon: Handshake, title: 'Professional Services' },
  { icon: Target, title: 'Field Operations & Service' },
  { icon: Sparkles, title: 'More (Custom Solutions)' },
]

const industryBenefits = [
  { icon: Target, title: 'Industry-Aligned', description: 'Built around real business processes and workflows.' },
  { icon: Layers, title: 'Custom & Flexible', description: 'Adaptable to your operations and scale.' },
  { icon: Zap, title: 'Practical & Cost-Effective', description: 'Focused on business value and measurable outcomes.' },
  { icon: ShieldCheck, title: 'Reliable & Secure', description: 'Designed with dependable, maintainable systems in mind.' },
  { icon: Headset, title: 'Ongoing Support', description: 'Training, maintenance, and enhancement support.' },
]

const homeServices = [
  { icon: Code2, title: 'C++ Development', description: 'Application development, debugging, and performance improvements.' },
  { icon: Monitor, title: 'Desktop Applications', description: 'C# / WPF Windows applications and business tools.' },
  { icon: CloudCog, title: 'Python & APIs', description: 'Backend applications, REST APIs, and integrations.' },
  { icon: Bot, title: 'AI & Automation', description: 'Intelligent AI capabilities and business process automation.' },
  { icon: Wrench, title: 'Software Maintenance', description: 'Troubleshooting, enhancements, and technical consulting.' },
]

const homeCapabilities = [
  { icon: Code2, title: 'Custom Software Development', description: 'Tailored software for your business' },
  { icon: Cpu, title: 'AI & Automation Solutions', description: 'Smarter and more efficient workflows' },
  { icon: Layers, title: 'Business Software Products', description: 'Practical applications for operations' },
  { icon: Headset, title: 'Maintenance & Technical Support', description: 'Keep your systems reliable' },
]

const homeProducts = [
  {
    icon: ShoppingCart,
    slug: 'retail-pos',
    title: 'C&K Retail POS',
    status: 'Available',
    description: 'Retail billing, inventory, sales management, and GST reporting.',
    features: ['Billing & Sales', 'Inventory', 'GST Reports'],
    suitableFor: ['Retail stores & supermarkets', 'Apparel, grocery, and general stores', 'Inventory and stock management', 'GST-compliant billing'],
  },
  {
    icon: Utensils,
    slug: 'restaurant-pos',
    title: 'C&K Restaurant POS',
    status: 'Under Development',
    description: 'Restaurant billing and operational workflows.',
    features: ['Dine-in / Takeaway', 'Menu & Tables', 'KOT'],
    suitableFor: ['Cafes, restaurants, and food outlets', 'Dine-in, takeaway, and delivery', 'Table and order management', 'Menu and pricing control'],
  },
  {
    icon: HeartPulse,
    slug: 'hospital-billing',
    title: 'C&K Hospital Billing',
    status: 'Under Development',
    description: 'A developing concept for OP billing, pharmacy, and patient workflows.',
    features: ['OP Billing', 'Pharmacy', 'Patient Records'],
    suitableFor: ['Clinics and multi-specialty hospitals', 'OP billing and registration', 'Pharmacy and stock management', 'Patient records and billing history'],
  },
]

const portfolioFilters = ['All Areas', 'Desktop Apps', 'APIs & Backend', 'AI & Automation', 'POS & Business Apps', 'Consulting'] as const

const portfolioCards = [
  {
    slug: 'cpp-engineering',
    icon: Code2,
    title: 'C++ Engineering & Debugging',
    status: 'Capability showcase',
    description: 'C++ development examples include debugging, performance optimization, concurrency, resource management, and legacy modernization.',
    categories: ['Desktop Apps', 'Consulting'],
    technologies: ['C++', 'Qt', 'Performance'],
    previewTitle: 'C++ ENGINEERING',
    previewItems: ['Debugging', 'Optimization', 'Modernization'],
    href: '/services/cpp-development',
    linkLabel: 'Explore C++ Services',
  },
  {
    slug: 'retail-pos',
    icon: ShoppingCart,
    title: 'C&K Retail POS',
    status: 'Available product',
    description: 'Retail billing, inventory, purchases, customer management, sales reports, and GST reporting. Current launch scope: one Windows computer and one tested mobile connection.',
    categories: ['POS & Business Apps'],
    technologies: ['Retail', 'Billing', 'Inventory'],
    previewTitle: 'RETAIL POS',
    previewItems: ['Billing', 'Inventory', 'Reports'],
    href: '/products/retail-pos',
    linkLabel: 'Explore Retail POS',
  },
  {
    slug: 'restaurant-pos',
    icon: Utensils,
    title: 'C&K Restaurant POS',
    status: 'Under-development concept',
    description: 'A proposed restaurant workflow for tables, menus, orders, kitchen tickets, billing, and reports. Screens and features remain conceptual until implemented and validated.',
    categories: ['POS & Business Apps'],
    technologies: ['Restaurant Workflows', 'Orders', 'Billing'],
    previewTitle: 'RESTAURANT POS',
    previewItems: ['Tables', 'Orders', 'Kitchen tickets'],
    href: '/products/restaurant-pos',
    linkLabel: 'View Restaurant Concept',
  },
  {
    slug: 'hospital-billing',
    icon: HeartPulse,
    title: 'C&K Hospital Billing',
    status: 'Under-development concept',
    description: 'A proposed healthcare workflow for OP billing, pharmacy, patient records, inventory, and reports. LAN and multi-PC deployment remain unvalidated plans.',
    categories: ['POS & Business Apps'],
    technologies: ['Healthcare', 'OP Billing', 'Pharmacy'],
    previewTitle: 'HOSPITAL BILLING',
    previewItems: ['OP billing', 'Pharmacy', 'Patient records'],
    href: '/products/hospital-billing',
    linkLabel: 'View Hospital Concept',
  },
  {
    slug: 'ai-development-agents',
    icon: Bot,
    title: 'AI-Powered Development Agents',
    status: 'Exploratory capability',
    description: 'Explore assistant and agent workflows for task automation, code support, document handling, or system integrations; scope depends on project requirements.',
    categories: ['AI & Automation', 'APIs & Backend'],
    technologies: ['AI Integration', 'Automation', 'APIs'],
    previewTitle: 'AI & AUTOMATION',
    previewItems: ['Task support', 'Documents', 'Integrations'],
    href: '/services/ai-automation',
    linkLabel: 'Explore AI & Automation',
  },
  {
    slug: 'business-integrations',
    icon: CloudCog,
    title: 'Business Integrations & Reporting',
    status: 'Capability showcase',
    description: 'Python APIs, third-party connections, data processing, and reporting workflows to help business systems work together.',
    categories: ['APIs & Backend', 'Consulting'],
    technologies: ['Python', 'FastAPI', 'REST APIs'],
    previewTitle: 'SYSTEM INTEGRATIONS',
    previewItems: ['APIs', 'Data flows', 'Reporting'],
    href: '/services/python-api-development',
    linkLabel: 'Explore Python & APIs',
  },
]

const productHighlights = [
  { icon: Zap, title: 'Easy to Use', description: 'Clear, intuitive workflows for everyday operations.' },
  { icon: ListChecks, title: 'Reports & Insights', description: 'Operational and business reporting.' },
  { icon: Target, title: 'Product-Specific Setup', description: 'Capabilities and setup suited to each product.' },
  { icon: CloudCog, title: 'Data Backup', description: 'Secure and reliable data management.' },
  { icon: Wrench, title: 'Configurable', description: 'Flexible setup around your business.' },
  { icon: ShieldCheck, title: 'GST Ready', description: 'Billing and reporting designed for GST workflows.' },
]

const productImplementation = [
  { icon: MessageCircle, title: 'Understand', description: 'Discuss your business needs and requirements.' },
  { icon: Layers, title: 'Configure', description: 'Set up and customize the solution for your operations.' },
  { icon: Rocket, title: 'Deploy', description: 'Install, test, and get your solution ready.' },
  { icon: GraduationCap, title: 'Train', description: 'Hands-on guidance for your staff and users.' },
  { icon: Headset, title: 'Support', description: 'Ongoing assistance, updates, and maintenance.' },
]

const homeIndustries = [
  { icon: ShoppingCart, title: 'Retail & Local Businesses' },
  { icon: HeartPulse, title: 'Healthcare & Hospitals' },
  { icon: Utensils, title: 'Hospitality & Restaurants' },
  { icon: GraduationCap, title: 'Education & Training' },
  { icon: Laptop, title: 'Technology & Software' },
]

const reasonsToChoose = [
  { icon: Target, title: 'Requirement Focused', description: 'Solutions aligned with your business goals.' },
  { icon: Layers, title: 'Maintainable & Scalable', description: 'Built for reliability and future growth.' },
  { icon: UsersRound, title: 'Flexible Engagement', description: 'Project, support, or consulting—as you need.' },
  { icon: ShieldCheck, title: 'Ongoing Support', description: 'Deployment, maintenance, and assistance.' },
]

const aboutFocusAreas = [
  { icon: Code2, title: 'Software Engineering', description: 'Developing and improving software applications with a focus on functionality, maintainability, and performance.' },
  { icon: Layers, title: 'Business Applications', description: 'Creating software that supports everyday business operations, including retail billing and management workflows.' },
  { icon: Sparkles, title: 'Intelligent Automation', description: 'Helping businesses identify opportunities to simplify repetitive processes through automation and AI integration.' },
]

const workSteps = [
  { icon: MessageCircle, title: 'Understand', description: 'Discuss your requirements and business goals.' },
  { icon: ListChecks, title: 'Plan', description: 'Define a practical solution and project scope.' },
  { icon: Code2, title: 'Develop', description: 'Build and validate the solution iteratively.' },
  { icon: Laptop, title: 'Deploy', description: 'Implement and set up in your environment.' },
  { icon: Headset, title: 'Support', description: 'Provide ongoing maintenance and improvements.' },
]

const technologies = ['C++', 'C#', 'Python', 'WPF', 'Qt', 'React', 'Next.js', 'Node.js', 'FastAPI', 'REST APIs', 'AWS', 'Microsoft Azure', 'AI Integration', 'Automated Testing']

const engagementModels = [
  { icon: Layers, title: 'Fixed-Scope Projects', description: 'Well-defined requirements with a clear scope, timeline, and deliverables.' },
  { icon: Clock3, title: 'Hourly Engagements', description: 'On-demand engineering support and development flexibility.' },
  { icon: Sparkles, title: 'Ongoing Maintenance', description: 'Continuous support, issue resolution, and application improvements.' },
  { icon: UsersRound, title: 'Technical Consulting', description: 'Architecture guidance, code reviews, and technology consulting.' },
]

const cppOfferings = [
  'C++ application development',
  'Debugging and issue resolution',
  'Performance analysis and optimization',
  'Memory and resource management',
  'Concurrency and multithreading support',
  'Build system and compilation support',
  'Code reviews and quality improvements',
  'Legacy application modernization',
  'Integration and system-level development',
  'Technical consulting and design guidance',
]

const cppUseCases = [
  { icon: Plane, title: 'Embedded & Avionics Systems', description: 'Onboard software, system health monitoring, and real-time applications.' },
  { icon: Layers, title: 'System & Platform Software', description: 'Core application development, device integration, and performance tuning.' },
  { icon: Monitor, title: 'Enterprise & Desktop Applications', description: 'High-performance C++ applications for specialized business needs.' },
]

const cppProcess = [
  { icon: Target, title: 'Understand', description: 'Discuss your application, issues, and business goals.' },
  { icon: ClipboardList, title: 'Assess', description: 'Analyze the codebase and define the scope of work.' },
  { icon: Code2, title: 'Develop', description: 'Implement the solution and improve the application.' },
  { icon: FlaskConical, title: 'Validate', description: 'Test, debug, and ensure stability and performance.' },
  { icon: Rocket, title: 'Deliver & Support', description: 'Handover the solution and provide ongoing support as needed.' },
]

const cppStrengths = [
  { icon: Wrench, title: 'Hands-on Expertise', description: 'Practical experience in building and troubleshooting C++ applications.' },
  { icon: Zap, title: 'Problem Solving', description: 'Focused, efficient, and practical resolution for complex issues.' },
  { icon: Layers, title: 'Quality & Maintainability', description: 'Clean, modular, and maintainable code with measurable improvements.' },
  { icon: UsersRound, title: 'Flexible Collaboration', description: 'Work as an extended engineering partner based on your project needs.' },
]

const desktopOfferings = [
  'Custom Windows application development',
  'C# / WPF application development',
  'Business workflow automation',
  'Database integration and data management',
  'User-friendly desktop interface design',
  'Enhancements to existing applications',
  'Legacy application modernization',
  'Reporting and data export',
  'Installation, deployment, and updates',
  'Ongoing maintenance and technical support',
]

const desktopTechnologies = ['C#', 'WPF', '.NET', 'Windows', 'SQL Server', 'SQLite', 'Entity Framework', 'Third-party Integrations']

const desktopSolutions = [
  { icon: ShoppingCart, title: 'Billing & POS Applications' },
  { icon: Layers, title: 'Inventory Management' },
  { icon: UsersRound, title: 'Customer Management' },
  { icon: ClipboardList, title: 'Reporting & Analytics Tools' },
  { icon: Zap, title: 'Workflow Automation' },
  { icon: Monitor, title: 'Custom Business Applications' },
]

const desktopProcess = [
  { icon: ClipboardList, title: 'Understand', description: 'Capture requirements and business workflows.' },
  { icon: Layers, title: 'Design', description: 'Plan application architecture and user experience.' },
  { icon: Code2, title: 'Develop', description: 'Build the application with regular updates and reviews.' },
  { icon: ShieldCheck, title: 'Test & Validate', description: 'Ensure functionality, reliability, and performance.' },
  { icon: Rocket, title: 'Deploy & Support', description: 'Install, configure, and provide ongoing maintenance.' },
]

const desktopUseCases = [
  { icon: ShoppingCart, title: 'Retail & Store Operations', description: 'Billing, inventory, and daily store management.' },
  { icon: Zap, title: 'Internal Business Tools', description: 'Workflow automation and process management.' },
  { icon: ClipboardList, title: 'Data Management Applications', description: 'Structured data entry, tracking, and reporting.' },
  { icon: Monitor, title: 'Operational Dashboards', description: 'Business performance and utilities.' },
  { icon: Wrench, title: 'Application Modernization', description: 'Upgrade and improve existing desktop software.' },
]

const pythonOfferings = [
  'Python application development',
  'FastAPI backend and REST API development',
  'Third-party and internal API integration',
  'Business process automation and scripting',
  'Data processing and workflow services',
  'Database design and integration',
  'Microservice-based solutions when appropriate',
  'API testing, documentation, and deployment',
  'Performance tuning and optimization',
  'Ongoing support and enhancements',
]

const pythonTechnologies = ['Python', 'FastAPI', 'Flask', 'Django', 'PostgreSQL', 'MySQL', 'Redis', 'Docker']

const pythonUseCases = [
  { icon: Zap, title: 'Business Automation', description: 'Automate repetitive workflows, data processing, and reporting.' },
  { icon: CloudCog, title: 'System Integration', description: 'Connect applications with external and third-party services such as payments, inventory, and CRM.' },
  { icon: Code2, title: 'Custom API Services', description: 'Build secure and scalable APIs for web, mobile, or desktop applications.' },
]

const pythonProcess = [
  { icon: ClipboardList, title: 'Understand', description: 'Discuss business needs, integrations, and requirements.' },
  { icon: Layers, title: 'Design', description: 'Define architecture, data flow, and API contracts.' },
  { icon: Code2, title: 'Develop', description: 'Build the application and APIs using proven practices.' },
  { icon: ShieldCheck, title: 'Test & Validate', description: 'Perform functional, integration, and performance testing.' },
  { icon: Rocket, title: 'Deploy & Support', description: 'Deploy to your environment and provide ongoing support.' },
]

const pythonBenefits = [
  { icon: ShieldCheck, title: 'Reliable & Secure', description: 'Build dependable and secure backend services.' },
  { icon: Layers, title: 'Scalable Design', description: 'Solutions designed to grow with your business needs.' },
  { icon: Zap, title: 'Faster Integration', description: 'Connect your existing tools and systems efficiently.' },
  { icon: Target, title: 'Business-Focused', description: 'Build around real operational requirements.' },
]

const aiOfferings = [
  'AI integration into existing applications',
  'AI-powered business assistants for Q&A and search',
  'Document and information processing',
  'Workflow automation and task orchestration',
  'Data extraction and structured output',
  'Intelligent search and knowledge access',
  'API-based AI integrations with OpenAI or Azure OpenAI',
  'Custom AI features for your application',
  'Proof-of-concept and pilot solutions',
  'Guidance on practical and cost-effective AI use',
]

const aiTechnologies = ['OpenAI', 'Azure OpenAI', 'Python', 'LangChain', 'LlamaIndex', 'FastAPI', 'Docker', 'APIs & Integrations']

const aiUseCases = [
  { icon: ClipboardList, title: 'Document Processing', description: 'Extract key information from invoices, forms, or reports and convert it into structured data.' },
  { icon: Layers, title: 'Business Workflow Automation', description: 'Automate repetitive tasks such as data entry, classification, or status updates.' },
  { icon: MessageCircle, title: 'AI-Powered Assistance', description: 'Build domain-specific assistants for internal support, knowledge search, or operations.' },
]

const aiProcess = [
  { icon: Eye, title: 'Identify', description: 'Understand the process and find the right opportunity for AI or automation.' },
  { icon: Sparkles, title: 'Evaluate', description: 'Propose a practical solution approach and define the scope.' },
  { icon: Code2, title: 'Build', description: 'Develop a focused solution or proof of concept.' },
  { icon: FlaskConical, title: 'Validate', description: 'Test with representative data and refine based on your feedback.' },
  { icon: Rocket, title: 'Implement', description: 'Deploy, integrate, and support the solution in your environment.' },
]

const aiPrinciples = [
  { icon: Target, title: 'Business-Focused', description: 'Solutions aligned with real business needs and measurable value.' },
  { icon: Rocket, title: 'Quick to Start', description: 'Start with a focused use case or proof of concept and scale as needed.' },
  { icon: ShieldCheck, title: 'Safe & Responsible', description: 'Thoughtful implementation with data privacy and security in mind.' },
  { icon: Layers, title: 'Integration Ready', description: 'Works with your existing applications, data, and tools.' },
]

const maintenanceOfferings = [
  'Application troubleshooting and bug fixing',
  'Issue analysis and root cause resolution',
  'Performance analysis and optimization',
  'Code reviews and quality improvements',
  'Feature enhancements and minor upgrades',
  'Existing codebase assessment',
  'Technical documentation and knowledge transfer',
  'Deployment and configuration support',
  'Technology and architecture consulting',
  'Ongoing maintenance and support',
]

const maintenanceExpertise = ['C++', 'C#', 'WPF', 'Python', 'Linux', 'Databases', 'Build & Tools (CMake, etc.)', 'System & Application Support']

const maintenanceEngagements = [
  { icon: Layers, title: 'One-Time Issue Resolution', description: 'Focused support to diagnose and fix a specific problem.' },
  { icon: ClipboardList, title: 'Fixed-Scope Maintenance', description: 'A planned set of enhancements, fixes, or improvements.' },
  { icon: Zap, title: 'Monthly Maintenance', description: 'Ongoing support, issue resolution, and minor enhancements.' },
  { icon: UsersRound, title: 'Technical Consulting', description: 'Architecture guidance, code reviews, and technology recommendations.' },
]

const maintenanceProcess = [
  { icon: Eye, title: 'Assess', description: 'Understand the issue, review the application, and analyze the impact.' },
  { icon: ClipboardList, title: 'Plan', description: 'Define the scope, approach, and resolution plan.' },
  { icon: Code2, title: 'Implement', description: 'Fix, enhance, or optimize the application.' },
  { icon: ShieldCheck, title: 'Validate', description: 'Test changes to ensure stability and quality.' },
  { icon: Headset, title: 'Support', description: 'Deploy the solution and provide ongoing assistance as needed.' },
]

const maintenanceBenefits = [
  { icon: Target, title: 'Quick Issue Resolution', description: 'Focused, practical troubleshooting to minimize downtime.' },
  { icon: Layers, title: 'Improved Stability', description: 'Enhancements and optimizations for reliable performance.' },
  { icon: Code2, title: 'Code Quality Focus', description: 'Reviews and best practices that support maintainability.' },
  { icon: UsersRound, title: 'Flexible & Cost-Effective', description: 'Engagement options that fit your needs and budget.' },
]

const faqs = [
  ['What services does C&K provide?', 'C&K provides C++ development, desktop applications, Python and API development, AI and automation, and software maintenance and technical support.'],
  ['How does a typical engagement start?', 'We begin with a consultation to understand the business need, constraints, stakeholders, and desired outcome. We then propose scope, responsibilities, delivery stages, and pricing in a written agreement.'],
  ['Can you support an existing application?', 'Yes. We can assess an existing application, improve maintenance and reliability, address incidents, plan enhancements, and help with modernization or integrations.'],
  ['Can you support both new and existing software?', 'Yes. C&K can help plan and develop new applications, integrate systems, troubleshoot existing software, and provide ongoing maintenance.'],
  ['How is pricing determined?', 'Pricing depends on scope, complexity, duration, team size, and support requirements. We confirm commercial terms in writing before work begins.'],
]

const routeMeta: Record<string, { title: string; description: string }> = {
  '/': { title: 'C&K Global Solutions | Software & Technology', description: 'Custom software, AI automation, business applications, and practical technology solutions for growing businesses.' },
  '/about': { title: 'About C&K Global Solutions', description: 'Learn about C&K Global Solutions, a technology company focused on practical software, business applications, and digital automation.' },
  '/services': { title: 'Software Development Services | C&K Global', description: 'Explore C++ development, desktop applications, Python APIs, AI automation, and software maintenance services.' },
  '/products': { title: 'Business Software Products | C&K Global Solutions', description: 'Explore C&K software products for retail, restaurants, and healthcare, including product features and availability.' },
  '/products/retail-pos': { title: 'C&K Retail POS | C&K Global Solutions', description: 'Explore C&K Retail POS for billing, inventory, purchases, customer management, and GST reporting. Current launch scope: one Windows computer and one tested mobile connection.' },
  '/products/restaurant-pos': { title: 'C&K Restaurant POS Concept | C&K Global Solutions', description: 'Explore the under-development C&K Restaurant POS concept, with planned table, order, menu, kitchen ticket, billing, and reporting workflows.' },
  '/products/hospital-billing': { title: 'C&K Hospital Billing Concept | C&K Global Solutions', description: 'Explore the under-development C&K Hospital Billing concept for proposed OP billing, pharmacy, patient records, inventory, and reporting workflows.' },
  '/industries': { title: 'Industries | C&K Global Solutions', description: 'Practical software and business applications for retail, healthcare, hospitality, education, and technology organizations.' },
  '/portfolio': { title: 'Portfolio & Capabilities | C&K Global Solutions', description: 'Explore C&K Global Solutions capabilities across software engineering, business applications, AI automation, and integrations.' },
  '/contact': { title: 'Contact C&K Global Solutions', description: 'Contact C&K Global Solutions about software development, business applications, AI automation, and technical support.' },
  '/privacy': { title: 'Privacy Policy | C&K Global Solutions', description: 'How C&K Global Solutions handles website enquiries and personal information.' },
  '/terms': { title: 'Website Terms | C&K Global Solutions', description: 'Terms governing use of the C&K Global Solutions website.' },
  '/careers': { title: 'Careers | C&K Global Solutions', description: 'Explore career opportunities and connect with C&K Global Solutions.' },
}

type SubmitStatus = 'idle' | 'sending' | 'success' | 'activation' | 'error'

function usePageMetadata() {
  const location = useLocation()

  useEffect(() => {
    const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID
    if (!measurementId) return
    if (window.localStorage.getItem('ck-analytics-consent') !== 'accepted') return
    const analytics = window as Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void }
    analytics.dataLayer = analytics.dataLayer ?? []
    analytics.gtag = analytics.gtag ?? ((...args: unknown[]) => analytics.dataLayer?.push(args))
    analytics.gtag('js', new Date())
    analytics.gtag('config', measurementId, { send_page_view: false })
    if (!document.querySelector(`script[src*="${measurementId}"]`)) {
      const script = document.createElement('script')
      script.async = true
      script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
      document.head.appendChild(script)
    }
  }, [])

  useEffect(() => {
    const service = services.find(({ slug }) => location.pathname === `/services/${slug}`)
    const meta = service
      ? { title: `${service.title} | C&K Global Solutions`, description: service.description }
      : routeMeta[location.pathname] ?? routeMeta['/']
    document.title = meta.title

    const setMeta = (selector: string, attribute: string, value: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector)
      if (!element) {
        element = document.createElement('meta')
        const [name, key] = selector.includes('property=') ? ['property', selector.match(/"(.+)"/)?.[1]] : ['name', selector.match(/"(.+)"/)?.[1]]
        if (key) element.setAttribute(name, key)
        document.head.appendChild(element)
      }
      element.setAttribute(attribute, value)
    }

    setMeta('meta[name="description"]', 'content', meta.description)
    setMeta('meta[property="og:title"]', 'content', meta.title)
    setMeta('meta[property="og:description"]', 'content', meta.description)
    setMeta('meta[property="og:url"]', 'content', `${siteUrl}${location.pathname}`)
    const googleVerification = import.meta.env.VITE_GOOGLE_SITE_VERIFICATION
    const bingVerification = import.meta.env.VITE_BING_SITE_VERIFICATION
    if (googleVerification) setMeta('meta[name="google-site-verification"]', 'content', googleVerification)
    if (bingVerification) setMeta('meta[name="msvalidate.01"]', 'content', bingVerification)

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = `${siteUrl}${location.pathname}`

    let structuredData = document.head.querySelector<HTMLScriptElement>('script[data-route-jsonld]')
    if (!structuredData) {
      structuredData = document.createElement('script')
      structuredData.type = 'application/ld+json'
      structuredData.dataset.routeJsonld = 'true'
      document.head.appendChild(structuredData)
    }
    structuredData.textContent = JSON.stringify(service
      ? { '@context': 'https://schema.org', '@type': 'Service', name: service.title, description: service.description, provider: { '@type': 'Organization', name: companyName, url: siteUrl } }
      : { '@context': 'https://schema.org', '@type': 'Organization', name: companyName, url: siteUrl, email: 'support@ckglobals.com' })

    const analytics = window as Window & { gtag?: (...args: unknown[]) => void }
    analytics.gtag?.('event', 'page_view', { page_path: location.pathname, page_title: meta.title })
    window.scrollTo({ top: 0 })
  }, [location.pathname])

  useEffect(() => {
    if (!location.hash) return
    const targetId = location.hash.slice(1)
    window.requestAnimationFrame(() => document.getElementById(targetId)?.scrollIntoView())
  }, [location.pathname, location.hash])
}

function Header({ menuOpen, setMenuOpen }: { menuOpen: boolean; setMenuOpen: (open: boolean) => void }) {
  const [servicesOpen, setServicesOpen] = useState(false)
  const servicesRef = useRef<HTMLDivElement>(null)
  const closeMenu = () => { setMenuOpen(false); setServicesOpen(false) }

  useEffect(() => {
    if (!servicesOpen) return
    const handleOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node && !servicesRef.current?.contains(event.target)) setServicesOpen(false)
    }
    document.addEventListener('pointerdown', handleOutsideClick)
    return () => document.removeEventListener('pointerdown', handleOutsideClick)
  }, [servicesOpen])

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="C and K Global home" onClick={closeMenu}>
        <img className="brand-logo" src="/ck-global-solutions-logo.png" alt="" />
      </Link>
      <button className="menu-button" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => { setMenuOpen(!menuOpen); setServicesOpen(false) }}>
        {menuOpen ? <X /> : <Menu />}
      </button>
      <nav id="main-navigation" className={menuOpen ? 'nav-links is-open' : 'nav-links'} aria-label="Main navigation" onKeyDown={(event) => {
        if (event.key === 'Escape') {
          if (servicesOpen) { setServicesOpen(false); document.getElementById('services-menu-button')?.focus() }
          else if (menuOpen) { closeMenu(); document.querySelector<HTMLButtonElement>('.menu-button')?.focus() }
        }
      }}>
        <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
        <NavLink to="/about" onClick={closeMenu}>About</NavLink>
        <div className="nav-services" ref={servicesRef}>
          <NavLink to="/services" onClick={closeMenu}>Services</NavLink>
          <button id="services-menu-button" className="services-menu-button" type="button" aria-label="Service links" aria-expanded={servicesOpen} aria-controls="service-links" onClick={() => setServicesOpen((open) => !open)}><ChevronRight size={16} aria-hidden="true" /></button>
          <div id="service-links" className="services-menu" hidden={!servicesOpen}>
            <span>Explore our services</span>
            {services.map(({ slug, title, icon: Icon }) => <Link key={slug} to={`/services/${slug}`} onClick={closeMenu}><Icon size={18} aria-hidden="true" />{title}<ArrowRight size={15} aria-hidden="true" /></Link>)}
          </div>
        </div>
        <NavLink to="/products" onClick={closeMenu}>Products</NavLink>
        <NavLink to="/industries" onClick={closeMenu}>Industries</NavLink>
        <NavLink to="/portfolio" onClick={closeMenu}>Portfolio</NavLink>
        <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
        <NavLink className="nav-cta" to="/contact" onClick={closeMenu}><MessageCircle size={15} /> Discuss Your Project</NavLink>
      </nav>
    </header>
  )
}

function ServicePageHero({ eyebrow, title, description, codeLanguage = 'general', heroVisual, children }: { eyebrow: string; title: string; description: string; codeLanguage?: 'general' | 'cpp'; heroVisual?: ReactNode; children?: ReactNode }) {
  return (
    <section className="service-page-hero">
      <img src="/hero-office.webp" alt="Modern office and technology workspace" />
      <div className="service-page-hero-shade" />
      <div className="service-page-hero-content">
        <nav aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span>{eyebrow === 'Services' ? <span aria-current="page">Services</span> : <><Link to="/services">Services</Link><span>/</span><span aria-current="page">{title}</span></>}</nav>
        <p className="section-kicker">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{description}</p>
        {children}
      </div>
      <div className="service-page-hero-visual" aria-hidden="true">
        {heroVisual ?? <>
          <div className="hero-code-window">
            <div className="hero-window-bar"><i /><i /><i /><span>{codeLanguage === 'cpp' ? 'engine / main.cpp' : 'software / engineering'}</span></div>
            {codeLanguage === 'cpp'
              ? <pre><code><span>#include &lt;iostream&gt;</span>{'\n'}class System {'{'}{'\n'}  <span>public:</span>{'\n'}    <span>void</span> healthCheck() {'{'}{'\n'}      std::cout &lt;&lt; <b>&quot;System OK&quot;</b>;{'\n'}    {'}'}{'\n'}{'}'};</code></pre>
              : <pre><code><span>function</span> buildSolution() {'{'}{'\n'}  requirements = <b>&apos;understood&apos;</b>{'\n'}  software = <b>&apos;developed&apos;</b>{'\n'}  quality = <b>&apos;validated&apos;</b>{'\n'}  <span>return</span> solution{'\n'}{'}'}</code></pre>}
          </div>
          <span className="service-hero-chip"><Code2 /></span>
          <span className="service-hero-chip service-hero-chip-cloud"><CloudCog /></span>
          <span className="service-hero-chip service-hero-chip-ai"><Cpu /></span>
        </>}
      </div>
    </section>
  )
}

function ServiceCards() {
  return (
    <div className="service-overview-grid">
      {services.map(({ icon: Icon, number, slug, title, description, deliverables }) => (
        <article className="service-overview-card" key={slug}>
          <div className="service-overview-card-top"><span className="service-overview-icon"><Icon aria-hidden="true" /></span><span>{number} / 05</span></div>
          <h3>{title}</h3>
          <p>{description}</p>
          <ul>{deliverables.slice(0, 4).map((deliverable) => <li key={deliverable}><CheckCircle2 aria-hidden="true" />{deliverable}</li>)}</ul>
          <Link to={`/services/${slug}`}>Learn More <ArrowRight size={16} /></Link>
        </article>
      ))}
    </div>
  )
}

function HomePage() {
  return (
    <div className="home-page">
      <section className="hero-section">
        <img className="hero-image" src="/hero-office.webp" alt="Modern collaborative office prepared for a strategic workshop" fetchPriority="high" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow"><Sparkles size={15} /> Technology & software solutions</p>
          <h1>Building Intelligent Digital Solutions for <span>Growing Businesses</span></h1>
          <p className="hero-lead">Custom software engineering, business applications, AI automation, and practical technology solutions for real-world business needs.</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/contact">Discuss Your Project <ArrowRight size={18} /></Link>
            <Link className="button button-outline" to="/services"><Layers size={17} /> Explore Our Services</Link>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-code-window">
            <div className="hero-window-bar"><i /><i /><i /><span>ck-global / solution.ts</span></div>
            <pre><code><span>const</span> solution = {'{'}{'\n'}  business: <b>&apos;your goals&apos;</b>,{'\n'}  software: <b>&apos;built to scale&apos;</b>,{'\n'}  automation: <b>true</b>,{'\n'}  support: <b>&apos;always-on&apos;</b>{'\n'}{'}'}{'\n\n'}<span>build</span>(solution)</code></pre>
          </div>
          <span className="hero-tech-chip hero-tech-chip-code"><Code2 /></span>
          <span className="hero-tech-chip hero-tech-chip-cloud"><CloudCog /></span>
          <span className="hero-tech-chip hero-tech-chip-ai"><Cpu /></span>
        </div>
      </section>
      <div className="capability-strip" aria-label="Key capabilities">
        {homeCapabilities.map(({ icon: Icon, title, description }) => <div className="capability-item" key={title}><span className="capability-icon"><Icon aria-hidden="true" /></span><span><strong>{title}</strong><small>{description}</small></span></div>)}
      </div>
      <section className="home-services section" id="services">
        <div className="home-section-intro"><p className="section-kicker">Our Services</p><h2>Engineering Solutions for Your Technology Needs</h2><p>From application development to AI integration, we provide focused software services that solve real business challenges.</p><Link className="button button-light" to="/services">View All Services <ArrowRight size={17} /></Link></div>
        <div className="home-service-grid">{homeServices.map(({ icon: Icon, title, description }) => <Link className="home-service-card" to="/services" key={title}><Icon aria-hidden="true" /><span><strong>{title}</strong><small>{description}</small></span></Link>)}</div>
      </section>
      <section className="products-section section" id="products" aria-labelledby="products-heading">
        <div className="home-section-intro"><p className="section-kicker">Our Products</p><h2 id="products-heading">Business Software for Everyday Operations</h2><p>Purpose-built applications designed to simplify operations, improve efficiency, and help you manage your business better.</p></div>
        <div className="product-grid">{homeProducts.map(({ icon: Icon, slug, title, status, description }) => <article className={`product-card product-card-${slug}`} key={slug}>
          <div className="product-art"><div className="product-app-window"><div className="product-app-top"><span /><span /><span /></div><Icon aria-hidden="true" /><div className="product-app-lines"><i /><i /><i /></div></div></div>
          <div className="product-card-copy"><span className={`product-status ${status === 'Available' ? 'is-available' : 'is-development'}`}>{status}</span><h3>{title}</h3><p>{description}</p><Link to={status === 'Available' ? `/products/${slug}` : `/contact?service=general&product=${slug}`}>{status === 'Available' ? 'Explore Retail POS' : 'Register Your Interest'} <ArrowRight size={16} /></Link>{slug === 'restaurant-pos' && <Link className="product-card-concept-link" to="/products/restaurant-pos">View Restaurant POS Concept <ArrowRight size={16} /></Link>}{slug === 'hospital-billing' && <Link className="product-card-concept-link product-card-concept-link-hospital" to="/products/hospital-billing">View Hospital Billing Concept <ArrowRight size={16} /></Link>}</div>
        </article>)}</div>
        <Link className="button button-light products-all-link" to="/products">View All Products <ArrowRight size={17} /></Link>
      </section>
      <section className="projects-section section" id="portfolio" aria-labelledby="projects-heading">
        <div className="section-heading"><div><p className="section-kicker">Portfolio</p><h2 id="projects-heading">Selected work.</h2></div><p>Websites and applications built to meet real business needs.</p></div>
        <div className="projects-grid">
          <article className="project-card">
            <div className="project-card-top"><span>01 / Project</span><Globe2 size={26} aria-hidden="true" /></div>
            <h3>Zenvira LIora</h3>
            <p>Website and sales application.</p>
            <ul aria-label="Project scope"><li>Website</li><li>Sales app</li></ul>
          </article>
          <article className="project-card">
            <div className="project-card-top"><span>02 / Project</span><Globe2 size={26} aria-hidden="true" /></div>
            <h3>Kindred Academy</h3>
            <p>Website.</p>
            <ul aria-label="Project scope"><li>Website</li></ul>
          </article>
        </div>
        <Link className="portfolio-home-link" to="/portfolio">Explore Portfolio Capabilities <ArrowRight size={16} aria-hidden="true" /></Link>
      </section>
      <section className="home-industries section" aria-labelledby="home-industries-heading">
        <div className="home-section-intro"><p className="section-kicker">Industries We Support</p><h2 id="home-industries-heading">Solutions for Different Business Needs</h2><p>We work with businesses across industries to build practical and reliable software solutions.</p></div>
        <div className="home-industry-grid">{homeIndustries.map(({ icon: Icon, title }) => <Link to="/industries" className="home-industry-card" key={title}><Icon aria-hidden="true" /><strong>{title}</strong></Link>)}</div>
      </section>
      <section className="why-section section section-view" aria-labelledby="why-heading">
        <div className="home-section-intro"><p className="section-kicker">Why Choose C&K</p><h2 id="why-heading">Practical. Reliable. Business-Focused.</h2></div>
        <div className="why-grid">{reasonsToChoose.map(({ icon: Icon, title, description }) => <article key={title}><Icon aria-hidden="true" /><div><h3>{title}</h3><p>{description}</p></div></article>)}</div>
      </section>
      <section className="faq-section section section-view">
        <div className="section-heading"><div><p className="section-kicker">Frequently asked</p><h2>Questions, answered.</h2></div><p>Everything you need to start a conversation with our team.</p></div>
        <div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </section>
      <section className="home-cta section" aria-labelledby="home-cta-heading">
        <MessageCircle aria-hidden="true" />
        <div><h2 id="home-cta-heading">Have a Business or Technology Challenge?</h2><p>Let&apos;s discuss your requirements and explore the right solution for your business.</p></div>
        <Link className="button button-cta" to="/contact">Start a Conversation <ArrowRight size={17} /></Link>
      </section>
    </div>
  )
}

function ProductsPage() {
  return (
    <div className="products-overview-page">
      <section className="products-page-hero">
        <img src="/hero-office.webp" alt="" />
        <div className="products-page-hero-shade" />
        <div className="products-page-hero-content">
          <nav aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><span aria-current="page">Products</span></nav>
          <h1>Business Software Products</h1>
          <p>Purpose-built applications to simplify operations, improve efficiency, and help you manage your business better.</p>
          <div className="products-page-hero-actions">
            <Link className="button button-primary" to="/contact?service=general&product=retail-pos"><Zap size={16} /> Request a Demo</Link>
            <a className="button button-outline" href="/CK_Global_Solutions_Company_Profile_Updated_Draft.pdf" download><Download size={16} /> Download Company Profile</a>
          </div>
        </div>
        <div className="products-hero-visual" aria-hidden="true">
          <div className="products-hero-screen">
            <div className="products-hero-top"><span>C&K Business</span><span>Overview</span></div>
            <div className="products-hero-stats"><span><small>Sales</small><b>Business</b></span><span><small>Orders</small><b>Summary</b></span></div>
            <div className="products-hero-chart"><i /><i /><i /><i /><i /><i /></div>
          </div>
          <div className="products-hero-tablet"><ShoppingCart /><Utensils /><HeartPulse /></div>
          <span className="products-hero-chip"><ShoppingCart aria-hidden="true" /><b>Retail POS</b></span>
          <span className="products-hero-chip products-hero-chip-restaurant"><Utensils aria-hidden="true" /><b>Restaurant POS</b></span>
          <span className="products-hero-chip products-hero-chip-hospital"><HeartPulse aria-hidden="true" /><b>Hospital Billing</b></span>
        </div>
      </section>
      <section className="products-catalog-section section">
        <div className="products-section-heading"><p className="section-kicker">Our Products</p><h2>Complete Business Management Solutions</h2><p>Purpose-built software for retail, restaurants, and healthcare, with availability varying by product.</p></div>
        <div className="products-catalog-grid">
          {homeProducts.map(({ icon: Icon, slug, title, status, description, features }) => (
            <article className={`products-catalog-card products-catalog-${slug}`} id={slug} key={slug}>
              <div className="products-catalog-status"><span className={`product-status ${status === 'Available' ? 'is-available' : 'is-development'}`}>{status}</span></div>
              <div className="products-catalog-card-heading"><span><Icon aria-hidden="true" /></span><h3>{title}</h3></div>
              <p>{description}</p>
              <ul aria-label={`${title} feature highlights`}>{features.map((feature) => <li key={feature}><CheckCircle2 aria-hidden="true" />{feature}</li>)}</ul>
              <div className="products-catalog-actions">
                {(status === 'Available' || slug === 'restaurant-pos' || slug === 'hospital-billing') && <Link className="products-catalog-details" to={`/products/${slug}`}>{status === 'Available' ? `Explore ${title.replace('C&K ', '')}` : 'View Concept'}</Link>}
                <Link to={`/contact?service=general&product=${slug}`}>{status === 'Available' ? 'Request a Demo' : 'Get Updates'} <ArrowRight size={16} /></Link>
              </div>
            </article>
          ))}
        </div>
        <p className="products-development-note">Capabilities shown for products marked Under Development describe planned functionality and may evolve before release.</p>
      </section>
      <section className="product-highlights-section section">
        <div className="product-highlights-intro"><p className="section-kicker">Key Features</p><h2>Built for Day-to-Day Business Operations</h2><p>Common capabilities support reliable, secure, and easy-to-use business software.</p></div>
        <div className="product-highlights-grid">{productHighlights.map(({ icon: Icon, title, description }) => <article key={title}><Icon aria-hidden="true" /><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>
      <section className="product-fit-section section">
        <div className="product-fit-intro"><p className="section-kicker">Which Product Fits You?</p><h2>Choose the Right Solution for Your Business</h2><p>Different businesses have different operational needs. Here&apos;s a quick guide to help you choose.</p></div>
        <div className="product-fit-grid">{homeProducts.map(({ icon: Icon, slug, title, suitableFor }) => <article className={`product-fit-card product-fit-${slug}`} key={slug}><h3><Icon aria-hidden="true" />{title.replace('C&K ', '')}</h3><ul>{suitableFor.map((useCase) => <li key={useCase}><CheckCircle2 aria-hidden="true" />{useCase}</li>)}</ul></article>)}</div>
      </section>
      <section className="product-implementation-section section">
        <div className="product-implementation-intro"><p className="section-kicker">Implementation Process</p><h2>From Setup to Ongoing Support</h2><p>A simple and guided process to get your business up and running quickly.</p></div>
        <ol>{productImplementation.map(({ icon: Icon, title, description }, index) => <li key={title}><span className="product-implementation-icon"><Icon aria-hidden="true" /></span><h3>{title}</h3><p>{description}</p>{index < productImplementation.length - 1 && <ArrowRight className="product-implementation-arrow" aria-hidden="true" />}</li>)}</ol>
      </section>
      <section className="services-cta section products-page-cta">
        <Monitor aria-hidden="true" />
        <div><h2>Ready to Digitize Your Business Operations?</h2><p>Choose a solution, request a demo, or talk to us about your requirements.</p></div>
        <Link className="button button-cta" to="/contact?service=general&product=retail-pos">Request a Demo <ArrowRight size={17} /></Link>
      </section>
    </div>
  )
}

function ProductDetailPage() {
  const { slug } = useParams()
  if (slug === 'retail-pos') return <RetailPosPage />
  if (slug === 'restaurant-pos') return <RestaurantPosPage />
  if (slug === 'hospital-billing') return <HospitalBillingPage />
  return <Navigate to="/products" replace />
}

function RetailPosPage() {
  const retailPos = homeProducts.find(({ slug }) => slug === 'retail-pos')
  if (!retailPos) return <Navigate to="/products" replace />
  const detailFeatures = [
    'POS billing with barcode and item search',
    'Inventory and stock management',
    'Purchase and supplier management',
    'Customer management and history',
    'GST billing and tax reporting',
    'Sales, purchase, and stock reports',
    'Low-stock alerts',
    'Discounts, offers, and price lists',
    'Data backup and security',
    'Product and store administration',
  ]
  const appModules = [
    { icon: ShoppingCart, title: 'Billing & Sales' },
    { icon: Layers, title: 'Inventory' },
    { icon: Truck, title: 'Purchases' },
    { icon: UsersRound, title: 'Customers' },
    { icon: ChartNoAxesColumnIncreasing, title: 'Reports' },
    { icon: Wrench, title: 'Administration' },
  ]
  const retailCategories = [
    { icon: ShoppingCart, title: 'Grocery & Supermarkets' },
    { icon: ShoppingBag, title: 'Apparel & Fashion Stores' },
    { icon: Gift, title: 'Gift & General Stores' },
    { icon: Sparkles, title: 'Jewellery & Accessories' },
    { icon: HeartPulse, title: 'Pharmacy (Retail)' },
    { icon: Wrench, title: 'Hardware & Electrical Stores' },
  ]
  const retailBenefits = [
    { icon: Zap, title: 'Quick Setup', description: 'Get started with a focused setup for your store.' },
    { icon: ShieldCheck, title: 'Reliable & Secure', description: 'Practical tools for consistent day-to-day operations.' },
    { icon: CheckCircle2, title: 'GST Compliant', description: 'Support for retail billing and GST reporting.' },
    { icon: Monitor, title: 'Single-Computer Scope', description: 'Current launch setup uses one Windows computer.' },
    { icon: Smartphone, title: 'Tested Mobile Connection', description: 'Includes one tested mobile connection.' },
  ]
  return (
    <div className="retail-pos-page">
      <section className="retail-pos-hero">
        <img src="/hero-office.webp" alt="" />
        <div className="retail-pos-hero-shade" />
        <div className="retail-pos-hero-content">
          <nav aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><Link to="/products">Products</Link><span>/</span><span aria-current="page">Retail POS</span></nav>
          <span className="product-status is-available">Available</span>
          <h1>C&K Retail POS</h1>
          <h2>Complete Retail Billing & Inventory Solution</h2>
          <p>A simple retail management system for billing, inventory, purchases, customer records, and GST reporting.</p>
          <p className="retail-pos-scope"><strong>Current tested setup:</strong> one Windows computer and one tested mobile connection.</p>
          <div className="retail-pos-hero-actions">
            <Link className="button button-primary" to="/contact?service=general&product=retail-pos"><Zap size={16} /> Request a Demo</Link>
            <a className="button button-outline" href="/CK_Global_Solutions_Company_Profile_Updated_Draft.pdf" download><Download size={16} /> Download Company Profile</a>
          </div>
        </div>
        <div className="retail-pos-hero-visual" aria-hidden="true">
          <div className="retail-pos-dashboard">
            <div className="retail-pos-dashboard-nav"><strong>C&K Retail POS</strong><span>Dashboard</span><span>Billing</span><span>Products</span><span>Inventory</span><span>Purchases</span><span>Reports</span></div>
            <div className="retail-pos-dashboard-main">
              <strong>Store Overview</strong>
              <div className="retail-pos-dashboard-metrics"><span>Today&apos;s Sales<b>Summary</b></span><span>Orders<b>Today</b></span><span>Stock<b>Overview</b></span></div>
              <div className="retail-pos-dashboard-chart"><i /><i /><i /><i /><i /><i /><i /></div>
            </div>
          </div>
          <span className="retail-pos-hero-chip"><ShoppingCart aria-hidden="true" /><b>Billing</b></span>
          <span className="retail-pos-hero-chip retail-pos-hero-chip-inventory"><Layers aria-hidden="true" /><b>Inventory</b></span>
        </div>
      </section>
      <section className="retail-pos-overview-section section">
        <div className="retail-pos-overview-copy"><p className="section-kicker">Overview</p><h2>Simplify Your Retail Operations</h2><p>C&K Retail POS helps you manage billing, stock, purchases, and reports in one place. It is easy to use, GST-compliant, and built for everyday retail business needs.</p><p className="retail-pos-scope-note">Designed for a single-store launch using one Windows computer and one tested mobile connection.</p></div>
        <div className="retail-pos-highlights">
          <article><Zap aria-hidden="true" /><h3>Fast Billing</h3><p>Quick and easy sales at the counter.</p></article>
          <article><Layers aria-hidden="true" /><h3>Stock Control</h3><p>Inventory visibility with stock alerts.</p></article>
          <article><ShieldCheck aria-hidden="true" /><h3>GST Ready</h3><p>Compliant billing and tax reports.</p></article>
          <article><ChartNoAxesColumnIncreasing aria-hidden="true" /><h3>Business Reports</h3><p>Sales, stock, and profit insights.</p></article>
          <article><Monitor aria-hidden="true" /><h3>Single-Computer Setup</h3><p>One Windows computer in the current launch scope.</p></article>
        </div>
      </section>
      <section className="retail-pos-features-section section">
        <div className="retail-pos-section-intro"><p className="section-kicker">Key Features</p><h2>Everything You Need to Run Your Store</h2><p>A practical set of features to manage sales, inventory, customers, and operations.</p></div>
        <ul className="retail-pos-feature-list">{detailFeatures.map((feature) => <li key={feature}><CheckCircle2 aria-hidden="true" />{feature}</li>)}</ul>
      </section>
      <section className="retail-pos-snapshots-section section">
        <div className="retail-pos-section-intro"><p className="section-kicker">Application Previews</p><h2>A Simple and Intuitive Experience</h2><p>Illustrative previews of the billing, inventory, and reporting workflows.</p></div>
        <div className="retail-pos-snapshots">
          <article><div className="retail-pos-preview retail-pos-preview-billing"><div className="retail-pos-preview-top">C&K Retail POS <span>Billing</span></div><div className="retail-pos-preview-products"><i /><i /><i /><i /></div><div className="retail-pos-preview-total">Total <b>₹1,240.00</b></div></div><h3>Billing (POS Screen)</h3></article>
          <article><div className="retail-pos-preview retail-pos-preview-inventory"><div className="retail-pos-preview-top">C&K Retail POS <span>Inventory</span></div><div className="retail-pos-preview-table"><i /><i /><i /><i /><i /><i /></div></div><h3>Inventory Management</h3></article>
          <article><div className="retail-pos-preview retail-pos-preview-reports"><div className="retail-pos-preview-top">C&K Retail POS <span>Reports</span></div><div className="retail-pos-preview-bars"><i /><i /><i /><i /><i /><i /></div></div><h3>Sales Reports</h3></article>
        </div>
      </section>
      <section className="retail-pos-modules-section section">
        <div className="retail-pos-section-intro"><p className="section-kicker">Solution Modules</p><h2>Practical Tools for Store Operations</h2><p>Choose the modules that support your day-to-day retail workflow.</p></div>
        <div className="retail-pos-modules">{appModules.map(({ icon: Icon, title }) => <article key={title}><Icon aria-hidden="true" /><h3>{title}</h3></article>)}</div>
      </section>
      <section className="retail-pos-categories-section section">
        <div className="retail-pos-section-intro"><p className="section-kicker">Ideal For</p><h2>For Various Retail Businesses</h2><p>A flexible retail solution for a range of single-store business needs.</p></div>
        <div className="retail-pos-categories">{retailCategories.map(({ icon: Icon, title }) => <article key={title}><span><Icon aria-hidden="true" /></span><h3>{title}</h3></article>)}</div>
      </section>
      <section className="retail-pos-benefits-section section">
        <div className="retail-pos-benefits-intro"><p className="section-kicker">Why Choose C&K Retail POS</p><h2>A Practical, Reliable and Cost-Effective Solution</h2></div>
        <div>{retailBenefits.map(({ icon: Icon, title, description }) => <article key={title}><Icon aria-hidden="true" /><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>
      <section className="services-cta section retail-pos-cta">
        <ShoppingCart aria-hidden="true" />
        <div><h2>Ready to Try C&K Retail POS?</h2><p>Request a demo to explore how it fits your store&apos;s current setup.</p></div>
        <Link className="button button-cta" to="/contact?service=general&product=retail-pos">Request a Demo <ArrowRight size={17} /></Link>
      </section>
    </div>
  )
}

function RestaurantPosPage() {
  const conceptFeatures = [
    'Planned dine-in, takeaway, and delivery order types',
    'Table and seating status management',
    'Menu items, categories, and configurable options',
    'Kitchen Order Ticket (KOT) printing and display',
    'Billing for dine-in, takeaway, and delivery',
    'Order status tracking from new to ready',
    'Item modifiers and special instructions',
    'Proposed payment and GST billing workflows',
    'Role-based staff access and activity tracking',
    'Daily sales and performance reports',
  ]
  const conceptModules = [
    { icon: Utensils, title: 'Tables & Seating' },
    { icon: Layers, title: 'Menu Management' },
    { icon: ClipboardList, title: 'Orders & KOT' },
    { icon: ShoppingCart, title: 'Billing & Payments' },
    { icon: ChartNoAxesColumnIncreasing, title: 'Reports & Analytics' },
    { icon: Wrench, title: 'System Settings' },
  ]
  const restaurantCategories = [
    { icon: Utensils, title: 'Restaurants (Dine-in)' },
    { icon: ShoppingBag, title: 'Cafes & Coffee Shops' },
    { icon: Zap, title: 'Quick Service (QSR)' },
    { icon: Layers, title: 'Cloud Kitchens & Takeaway' },
    { icon: Truck, title: 'Food Trucks & Outlets' },
  ]
  const proposedBenefits = [
    { icon: Zap, title: 'Faster Service', description: 'A planned flow for taking orders and sharing them with the kitchen.' },
    { icon: Target, title: 'Order Accuracy', description: 'Proposed item options and notes to clarify customer requests.' },
    { icon: RefreshCw, title: 'Connected Operations', description: 'Concept workflows linking tables, orders, kitchen, and billing.' },
    { icon: ShieldCheck, title: 'Practical Setup', description: 'A proposed solution shaped around restaurant operations.' },
    { icon: ChartNoAxesColumnIncreasing, title: 'Room to Grow', description: 'Planned reporting and configurable workflows for different venues.' },
  ]
  return (
    <div className="restaurant-pos-page">
      <section className="restaurant-pos-hero">
        <div className="restaurant-pos-hero-shade" />
        <div className="restaurant-pos-hero-content">
          <nav aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><Link to="/products">Products</Link><span>/</span><span aria-current="page">Restaurant POS</span></nav>
          <span className="product-status is-development">Under Development</span>
          <h1>C&K Restaurant POS</h1>
          <h2>Billing, Table Management and Order Control for Restaurants</h2>
          <p>A planned restaurant management concept for dine-in, takeaway, and delivery operations.</p>
          <p className="restaurant-pos-concept-note"><strong>Concept only:</strong> all features and screens shown here are conceptual until implemented and validated.</p>
          <div className="restaurant-pos-hero-actions">
            <Link className="button button-primary" to="/contact?service=general&product=restaurant-pos"><Zap size={16} /> Get Early Access</Link>
            <a className="button button-outline" href="#restaurant-pos-previews"><span aria-hidden="true">▶</span> View Demo (Preview)</a>
          </div>
        </div>
        <div className="restaurant-pos-hero-visual" aria-hidden="true">
          <div className="restaurant-pos-dashboard">
            <div className="restaurant-pos-dashboard-nav"><strong>C&K Restaurant POS</strong><span>Overview</span><span>Orders</span><span>Tables</span><span>Menu</span><span>KOT</span><span>Reports</span></div>
            <div className="restaurant-pos-dashboard-main">
              <div className="restaurant-pos-dashboard-heading"><strong>Table Overview</strong><span>Concept preview</span></div>
              <div className="restaurant-pos-dashboard-tables">
                <span> T01 <b>Available</b></span><span className="is-occupied">T02<b>Occupied</b></span><span className="is-ready">T03<b>Ready</b></span>
                <span className="is-occupied">T04<b>Occupied</b></span><span>T05<b>Available</b></span><span>T06<b>Available</b></span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="restaurant-pos-disclaimer" role="note"><strong>Under-development concept:</strong> the features and interface previews on this page are illustrative proposals, not confirmed product capabilities.</div>
      <section className="restaurant-pos-overview-section section">
        <div className="restaurant-pos-section-intro"><p className="section-kicker">Overview</p><h2>Streamline Your Restaurant Operations</h2><p>C&K Restaurant POS is a proposed concept for managing orders, tables, kitchen operations, and billing in one place. Its workflows remain under development and validation.</p></div>
        <div className="restaurant-pos-highlights">
          <article><Utensils aria-hidden="true" /><h3>Table Management</h3><p>Proposed table, seating, and order flow.</p></article>
          <article><ShoppingCart aria-hidden="true" /><h3>Order Management</h3><p>Planned order handling and status updates.</p></article>
          <article><ClipboardList aria-hidden="true" /><h3>Kitchen Order Tickets (KOT)</h3><p>Concept for sharing orders with the kitchen.</p></article>
          <article><ShieldCheck aria-hidden="true" /><h3>Billing & Payments</h3><p>Proposed billing workflows for service types.</p></article>
          <article><ChartNoAxesColumnIncreasing aria-hidden="true" /><h3>Reports & Insights</h3><p>Planned sales and performance reporting.</p></article>
        </div>
      </section>
      <section className="restaurant-pos-features-section section">
        <div className="restaurant-pos-section-intro"><p className="section-kicker">Planned Features</p><h2>Built Around Restaurant Workflows</h2><p>These capabilities are proposed and may change as the product is developed and validated.</p></div>
        <ul className="restaurant-pos-feature-list">{conceptFeatures.map((feature) => <li key={feature}><CheckCircle2 aria-hidden="true" />{feature}</li>)}</ul>
      </section>
      <section className="restaurant-pos-snapshots-section section" id="restaurant-pos-previews">
        <div className="restaurant-pos-section-intro"><p className="section-kicker">Application Snapshots</p><h2>See the Concept in Action</h2><p>Illustrative screens only. These are not screenshots of a released product.</p></div>
        <div className="restaurant-pos-snapshots">
          <article>
            <div className="restaurant-pos-preview restaurant-pos-preview-tables">
              <div className="restaurant-pos-preview-top">C&K Restaurant POS <span>Tables (Concept)</span></div>
              <div className="restaurant-pos-table-grid"><span> T01 <b>Available</b></span><span className="is-occupied">T02<b>Occupied</b></span><span className="is-occupied">T03<b>Occupied</b></span><span>T04<b>Available</b></span><span className="is-ready">T05<b>Ready</b></span><span>T06<b>Available</b></span></div>
            </div>
            <h3>Table Management (Concept)</h3>
          </article>
          <article>
            <div className="restaurant-pos-preview restaurant-pos-preview-menu">
              <div className="restaurant-pos-preview-top">C&K Restaurant POS <span>Order & Menu (Concept)</span></div>
              <div className="restaurant-pos-menu-items"><span><i />Veg Manchurian<b>₹180</b></span><span><i />Paneer Butter Masala<b>₹220</b></span><span><i />Veg Biryani<b>₹200</b></span></div>
              <div className="restaurant-pos-preview-total">Order total <b>₹600.00</b></div>
            </div>
            <h3>Order & Menu Screen (Concept)</h3>
          </article>
          <article>
            <div className="restaurant-pos-preview restaurant-pos-preview-kot">
              <div className="restaurant-pos-preview-top">C&K Restaurant POS <span>Kitchen Ticket (Concept)</span></div>
              <div className="restaurant-pos-kot-ticket"><strong>KOT — Table T05</strong><span>Veg Manchurian <b>2</b></span><span>Paneer Butter Masala <b>1</b></span><span>Special instructions <b>No onion</b></span></div>
            </div>
            <h3>KOT (Kitchen Order Ticket) Concept</h3>
          </article>
        </div>
      </section>
      <section className="restaurant-pos-modules-section section">
        <div className="restaurant-pos-section-intro"><p className="section-kicker">Solution Modules</p><h2>Concept Modules for Restaurant Management</h2><p>Module names and scope are proposals and have not been validated as product capabilities.</p></div>
        <div className="restaurant-pos-modules">{conceptModules.map(({ icon: Icon, title }) => <article key={title}><Icon aria-hidden="true" /><h3>{title}</h3></article>)}</div>
      </section>
      <section className="restaurant-pos-categories-section section">
        <div className="restaurant-pos-section-intro"><p className="section-kicker">Ideal For</p><h2>Proposed for Different Food Businesses</h2><p>Potential use cases for the concept include a range of restaurant and food-service operations.</p></div>
        <div className="restaurant-pos-categories">{restaurantCategories.map(({ icon: Icon, title }) => <article key={title}><span><Icon aria-hidden="true" /></span><h3>{title}</h3></article>)}</div>
      </section>
      <section className="restaurant-pos-benefits-section section">
        <div className="restaurant-pos-section-intro"><p className="section-kicker">Proposed Benefits</p><h2>A Concept Focused on Service and Efficiency</h2><p>These are intended benefits, dependent on final implementation and validation.</p></div>
        <div>{proposedBenefits.map(({ icon: Icon, title, description }) => <article key={title}><Icon aria-hidden="true" /><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>
      <section className="services-cta section restaurant-pos-cta">
        <Utensils aria-hidden="true" />
        <div><h2>Be the First to Explore C&K Restaurant POS</h2><p>Join the early-access list for updates as the product concept develops.</p></div>
        <Link className="button button-cta" to="/contact?service=general&product=restaurant-pos">Get Early Access <ArrowRight size={17} /></Link>
      </section>
    </div>
  )
}

function HospitalBillingPage() {
  const proposedFeatures = [
    'Planned patient registration and unique patient IDs',
    'Proposed OP billing for consultations and services',
    'Planned pharmacy billing and medicine inventory',
    'Proposed medicine batch, stock, and expiry tracking',
    'Patient visit history and previous bills (planned)',
    'Patient search and quick lookup (planned)',
    'Proposed OP, pharmacy, and collection reports',
    'Planned access roles for reception, pharmacy, and admin',
    'Proposed service and price configuration',
    'LAN deployment for one or multiple PCs (planned; unvalidated)',
  ]
  const proposedModules = [
    { icon: ClipboardList, title: 'Patient Management' },
    { icon: HeartPulse, title: 'OP Billing & Services' },
    { icon: ShoppingCart, title: 'Pharmacy & Inventory' },
    { icon: ChartNoAxesColumnIncreasing, title: 'Reports & Collections' },
    { icon: UsersRound, title: 'User & Role Management' },
    { icon: Wrench, title: 'System Configuration' },
  ]
  const healthcareCategories = [
    { icon: HeartPulse, title: 'Clinics & Polyclinics' },
    { icon: Monitor, title: 'Small & Medium Hospitals' },
    { icon: ShieldCheck, title: 'Specialty Clinics' },
    { icon: ShoppingBag, title: 'Clinic + Pharmacy Setups' },
  ]
  const proposedBenefits = [
    { icon: Zap, title: 'Quick to Deploy', description: 'A proposed setup flow for a focused clinic deployment.' },
    { icon: ShieldCheck, title: 'Reliable & Secure', description: 'Reliability and security remain design goals to validate.' },
    { icon: Target, title: 'Cost-Conscious', description: 'Planned with smaller healthcare practices in mind.' },
    { icon: Layers, title: 'Easy to Use', description: 'A proposed interface for common front-desk workflows.' },
    { icon: CloudCog, title: 'Flexible & Extensible', description: 'Potential enhancements depend on validated requirements.' },
  ]
  return (
    <div className="hospital-billing-page">
      <section className="hospital-billing-hero">
        <div className="hospital-billing-hero-shade" />
        <div className="hospital-billing-hero-content">
          <nav aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><Link to="/products">Products</Link><span>/</span><span aria-current="page">Hospital Billing</span></nav>
          <span className="product-status is-development">Under Development</span>
          <h1>C&K Hospital Billing</h1>
          <h2>OP Billing, Pharmacy and Patient Management</h2>
          <p>A developing software concept for billing and administrative workflows in clinics and hospitals.</p>
          <p className="hospital-billing-concept-note"><strong>Concept only:</strong> all features and screens shown here are proposed and not yet validated.</p>
          <div className="hospital-billing-hero-actions">
            <Link className="button button-primary" to="/contact?service=general&product=hospital-billing"><Zap size={16} /> Get Early Access</Link>
            <a className="button button-outline" href="#hospital-billing-previews"><span aria-hidden="true">▶</span> View Demo (Preview)</a>
          </div>
        </div>
        <div className="hospital-billing-hero-visual" aria-hidden="true">
          <div className="hospital-billing-dashboard">
            <div className="hospital-billing-dashboard-nav"><strong>C&K Hospital Billing</strong><span>Dashboard</span><span>OP Billing</span><span>Pharmacy</span><span>Patients</span><span>Reports</span><span>Settings</span></div>
            <div className="hospital-billing-dashboard-main">
              <strong>Today&apos;s Overview <small>Concept preview</small></strong>
              <div className="hospital-billing-dashboard-metrics"><span>OP Visits<b>Sample data</b></span><span>Billing Amount<b>Sample data</b></span><span>Pharmacy Sales<b>Sample data</b></span></div>
              <div className="hospital-billing-dashboard-visits"><span>Sample OP visit <b>Consultation</b></span><span>Sample OP visit <b>Pharmacy</b></span><span>Sample OP visit <b>Follow-up</b></span></div>
            </div>
          </div>
        </div>
      </section>
      <div className="hospital-billing-disclaimer" role="note"><strong>Under-development concept:</strong> features and screen previews are illustrative proposals, not confirmed capabilities. LAN and multi-PC deployment are planned only; the architecture and product have not been validated.</div>
      <section className="hospital-billing-overview-section section">
        <div className="hospital-billing-section-intro"><p className="section-kicker">Overview</p><h2>Digitize Your Hospital Operations</h2><p>C&K Hospital Billing is a proposed concept for OP billing, pharmacy sales, patient records, and daily administration in one system. All workflows remain under development and validation.</p></div>
        <div className="hospital-billing-highlights">
          <article><HeartPulse aria-hidden="true" /><h3>OP Billing</h3><p>Proposed registration and consultation billing.</p></article>
          <article><ShoppingCart aria-hidden="true" /><h3>Pharmacy Billing</h3><p>Planned medicine sales and stock workflows.</p></article>
          <article><ClipboardList aria-hidden="true" /><h3>Patient Records</h3><p>Proposed registration and visit history.</p></article>
          <article><ChartNoAxesColumnIncreasing aria-hidden="true" /><h3>Reports & Collections</h3><p>Planned daily and period reports.</p></article>
          <article><UsersRound aria-hidden="true" /><h3>User Roles</h3><p>Role configuration proposed for staff.</p></article>
        </div>
      </section>
      <section className="hospital-billing-features-section section">
        <div className="hospital-billing-section-intro"><p className="section-kicker">Planned Features</p><h2>Essential Workflows for Healthcare</h2><p>The features below are proposals. LAN and multi-PC setup are not validated capabilities.</p></div>
        <ul className="hospital-billing-feature-list">{proposedFeatures.map((feature) => <li key={feature}><CheckCircle2 aria-hidden="true" />{feature}</li>)}</ul>
      </section>
      <section className="hospital-billing-snapshots-section section" id="hospital-billing-previews">
        <div className="hospital-billing-section-intro"><p className="section-kicker">Application Snapshots</p><h2>A Look at the Concept Screens</h2><p>Illustrative screens only. They do not represent a released or validated product.</p></div>
        <div className="hospital-billing-snapshots">
          <article>
            <div className="hospital-billing-preview">
              <div className="hospital-billing-preview-top">C&K Hospital Billing <span>OP Billing (Concept)</span></div>
              <div className="hospital-billing-preview-details"><b>Sample patient</b><span>Consultation <b>Sample</b></span><span>Procedure <b>Sample</b></span><span className="hospital-billing-preview-total">Proposed total <b>—</b></span></div>
            </div>
            <h3>OP Billing Concept</h3>
          </article>
          <article>
            <div className="hospital-billing-preview">
              <div className="hospital-billing-preview-top">C&K Hospital Billing <span>Pharmacy (Concept)</span></div>
              <div className="hospital-billing-preview-details"><b>Sample pharmacy bill</b><span>Medicine item <b>Qty —</b></span><span>Batch / expiry <b>Planned</b></span><span className="hospital-billing-preview-total">Proposed total <b>—</b></span></div>
            </div>
            <h3>Pharmacy Billing Concept</h3>
          </article>
          <article>
            <div className="hospital-billing-preview">
              <div className="hospital-billing-preview-top">C&K Hospital Billing <span>Patient History (Concept)</span></div>
              <div className="hospital-billing-history"><span>Sample visit <b>OP</b><small>Visit record —</small></span><span>Sample visit <b>Pharmacy</b><small>Visit record —</small></span><span>Sample visit <b>Follow-up</b><small>Visit record —</small></span></div>
            </div>
            <h3>Patient History Concept</h3>
          </article>
        </div>
      </section>
      <section className="hospital-billing-modules-section section">
        <div className="hospital-billing-section-intro"><p className="section-kicker">Solution Modules</p><h2>Modular and Practical</h2><p>These modules outline a possible product structure and are subject to validation.</p></div>
        <div className="hospital-billing-modules">{proposedModules.map(({ icon: Icon, title }) => <article key={title}><Icon aria-hidden="true" /><h3>{title}</h3></article>)}</div>
      </section>
      <section className="hospital-billing-categories-section section">
        <div className="hospital-billing-section-intro"><p className="section-kicker">Ideal For</p><h2>Proposed for Clinics and Hospitals</h2><p>Potential use cases for this under-development concept include a range of healthcare settings.</p></div>
        <div className="hospital-billing-categories">{healthcareCategories.map(({ icon: Icon, title }) => <article key={title}><span><Icon aria-hidden="true" /></span><h3>{title}</h3></article>)}</div>
      </section>
      <section className="hospital-billing-benefits-section section">
        <div className="hospital-billing-section-intro"><p className="section-kicker">Proposed Benefits</p><h2>A Simple, Reliable and Cost-Conscious Concept</h2><p>These are design goals only and depend on implementation and validation.</p></div>
        <div>{proposedBenefits.map(({ icon: Icon, title, description }) => <article key={title}><Icon aria-hidden="true" /><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>
      <section className="services-cta section hospital-billing-cta">
        <HeartPulse aria-hidden="true" />
        <div><h2>Plan Your Hospital Billing Setup with C&K</h2><p>Register for early access and updates as the product concept develops.</p></div>
        <Link className="button button-cta" to="/contact?service=general&product=hospital-billing">Get Early Access <ArrowRight size={17} /></Link>
      </section>
    </div>
  )
}

function AboutPage() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <img src="/hero-office.webp" alt="Modern office interior" />
        <div className="about-hero-shade" />
        <div className="about-hero-content">
          <nav aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><span aria-current="page">About Us</span></nav>
          <h1>About C&K<br />Global Solutions</h1>
          <p>A technology company focused on practical software solutions, business applications, and digital automation.</p>
        </div>
      </section>
      <section className="about-overview section">
        <div className="about-overview-copy">
          <p className="section-kicker">Company Overview</p>
          <h2>Practical Technology for Real Business Needs</h2>
          <p>{companyName} is a Hyderabad-based technology services company focused on enterprise software, intelligent automation, and scalable digital systems. We help businesses plan, build, and improve software solutions that support their operations and growth.</p>
          <p>We combine practical software engineering with modern application architecture to deliver custom business systems, backend platforms, automation workflows, and technology consulting shaped around each customer&apos;s needs.</p>
          <a className="back-link" href="/CK_Global_Solutions_Company_Profile_Updated_Draft.pdf" download>Download company profile <Download size={16} aria-hidden="true" /></a>
        </div>
        <div className="about-principles">
          <article><span className="about-principle-icon"><Target aria-hidden="true" /></span><h3>Our Mission</h3><p>To deliver reliable, practical, and maintainable digital solutions that help businesses operate more efficiently.</p></article>
          <article><span className="about-principle-icon about-vision-icon"><Eye aria-hidden="true" /></span><h3>Our Vision</h3><p>To build a technology company that combines engineering expertise with useful software products for real business challenges.</p></article>
        </div>
      </section>
      <section className="about-focus section">
        <div className="about-focus-intro"><p className="section-kicker">What We Focus On</p><h2>Our Key Focus Areas</h2><p>We work across software engineering, business applications, and intelligent automation to support your technology goals.</p></div>
        <div className="about-focus-grid">{aboutFocusAreas.map(({ icon: Icon, title, description }) => <article key={title}><Icon aria-hidden="true" /><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>
      <section className="about-approach section">
        <div className="about-approach-intro"><p className="section-kicker">Our Approach</p><h2>How We Work</h2><p>A simple, collaborative, and transparent process to deliver the right solution for your needs.</p></div>
        <ol className="about-steps">{workSteps.map(({ icon: Icon, title, description }, index) => <li key={title}><span className="about-step-icon"><Icon aria-hidden="true" /></span><strong>{title}</strong><p>{description}</p>{index < workSteps.length - 1 && <ArrowRight className="about-step-arrow" aria-hidden="true" />}</li>)}</ol>
      </section>
      <section className="about-technology section">
        <div><p className="section-kicker">Technology Expertise</p><h2>Technologies We Work With</h2><p>A practical mix of proven and modern technologies to build reliable solutions.</p></div>
        <ul aria-label="Technologies C&K Global works with">{technologies.map((technology) => <li className="technology-badge" key={technology}>{technology}</li>)}</ul>
      </section>
      <section className="about-cta section">
        <Handshake aria-hidden="true" />
        <div><h2>Let&apos;s Build a Solution for Your Business</h2><p>Have a software requirement or business idea? We&apos;d like to hear from you.</p></div>
        <Link className="button button-cta" to="/contact">Discuss Your Requirements <ArrowRight size={17} /></Link>
      </section>
    </div>
  )
}

function ServicesPage() {
  return (
    <div className="services-overview-page">
      <ServicePageHero eyebrow="Services" title="Software Development Services" description="From individual engineering challenges to complete business applications, we provide focused software development and technical services designed around your requirements." />
      <section className="service-overview-section section">
        <div className="service-overview-heading"><p className="section-kicker">Our Services</p><h2>Engineering Solutions for Your Business</h2><p>A practical range of software development, automation, and support services to build, improve, and maintain your applications.</p></div>
        <ServiceCards />
      </section>
      <section className="engagement-section section">
        <div className="engagement-intro"><p className="section-kicker">Engagement Models</p><h2>Flexible Ways to Work with Us</h2><p>Choose an engagement model that fits your project needs, timeline, and budget.</p></div>
        <div className="engagement-grid">{engagementModels.map(({ icon: Icon, title, description }) => <article key={title}><Icon aria-hidden="true" /><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>
      <section className="services-cta section">
        <Monitor aria-hidden="true" />
        <div><h2>Need a Custom Software Solution?</h2><p>Tell us about your requirement and let&apos;s plan the right solution together.</p></div>
        <Link className="button button-cta" to="/contact">Discuss Your Project <ArrowRight size={17} /></Link>
      </section>
    </div>
  )
}

function ServiceDetailPage() {
  const { slug } = useParams()
  const service = services.find((item) => item.slug === slug)
  const legacyRedirects: Record<string, string> = {
    'ai-custom-software': '/services/ai-automation',
    'cloud-transformation': '/services',
    'application-support': '/services/software-maintenance',
    'hr-workforce-solutions': '/services',
  }
  if (!service) return <Navigate to={slug ? legacyRedirects[slug] ?? '/services' : '/services'} replace />
  if (service.slug === 'cpp-development') return <CppDevelopmentPage service={service} />
  if (service.slug === 'desktop-applications') return <DesktopApplicationPage service={service} />
  if (service.slug === 'python-api-development') return <PythonApiPage service={service} />
  if (service.slug === 'ai-automation') return <AiAutomationPage service={service} />
  if (service.slug === 'software-maintenance') return <SoftwareMaintenancePage service={service} />
  const Icon = service.icon
  return (
    <div className="service-detail-page">
      <ServicePageHero eyebrow={`Service ${service.number} / 05`} title={service.title} description={service.description} />
      <section className="service-detail section">
        <Link className="back-link" to="/services"><ArrowLeft size={17} /> All services</Link>
        <div className="service-detail-grid">
          <div><h2>What We Deliver</h2><ul>{service.deliverables.map((item) => <li key={item}><CheckCircle2 size={18} />{item}</li>)}</ul></div>
          <div><h2>Technologies & Capabilities</h2><ul>{service.technologies.map((item) => <li key={item}><CheckCircle2 size={18} />{item}</li>)}</ul></div>
          <div className="outcome-panel"><Icon aria-hidden="true" /><h2>Expected Outcome</h2><p>{service.outcome}</p><Link className="button button-primary" to={`/contact?service=${service.slug}`}>Discuss this service <ArrowRight size={18} /></Link></div>
        </div>
      </section>
      <section className="services-cta section">
        <Monitor aria-hidden="true" />
        <div><h2>Need Help with {service.title}?</h2><p>Tell us about your requirements and we&apos;ll discuss a practical approach.</p></div>
        <Link className="button button-cta" to={`/contact?service=${service.slug}`}>Discuss Your Project <ArrowRight size={17} /></Link>
      </section>
    </div>
  )
}

function CppDevelopmentPage({ service }: { service: typeof services[number] }) {
  return (
    <div className="service-detail-page cpp-service-page">
      <ServicePageHero
        eyebrow="C++ Development"
        title="C++ Development & Debugging Services"
        description="Reliable C++ engineering to build, troubleshoot, optimize, and enhance complex software applications."
        codeLanguage="cpp"
      >
        <div className="service-page-hero-actions">
          <Link className="button button-primary" to={`/contact?service=${service.slug}`}>Discuss Your Requirement <ArrowRight size={17} /></Link>
          <Link className="button button-outline" to={`/contact?service=${service.slug}`}><MessageCircle size={16} /> Get a Consultation</Link>
        </div>
      </ServicePageHero>
      <section className="cpp-service-overview section">
        <div className="cpp-overview-copy">
          <p className="section-kicker">Service Overview</p>
          <h2>Expert C++ Engineering for Complex Systems</h2>
          <p>We provide focused C++ development and engineering support for performance-critical, real-time, and enterprise software applications.</p>
          <p>From new development to troubleshooting and modernization, we help build reliable, maintainable, and efficient C++ solutions.</p>
        </div>
        <div className="cpp-offer-panel">
          <p className="section-kicker">What We Offer</p>
          <ul>{cppOfferings.map((offering) => <li key={offering}><CheckCircle2 aria-hidden="true" />{offering}</li>)}</ul>
        </div>
      </section>
      <section className="cpp-context-section section">
        <article className="cpp-tools-panel">
          <p className="section-kicker">Technology & Tools</p>
          <ul aria-label="C++ technologies and tools">
            {['C++', 'Qt', 'Google Test', 'Google Mock', 'Performance Profiling', 'Debugging', 'Automated Testing', 'Code Reviews'].map((tool) => <li key={tool}>{tool}</li>)}
          </ul>
        </article>
        <article className="cpp-use-cases-panel">
          <p className="section-kicker">Typical Use Cases</p>
          <div>{cppUseCases.map(({ icon: Icon, title, description }) => <section key={title}><span><Icon aria-hidden="true" /></span><div><h3>{title}</h3><p>{description}</p></div></section>)}</div>
        </article>
      </section>
      <section className="cpp-process-section section">
        <div className="cpp-section-heading"><p className="section-kicker">Our Engagement Process</p></div>
        <ol>{cppProcess.map(({ icon: Icon, title, description }, index) => <li key={title}><span className="cpp-process-icon"><Icon aria-hidden="true" /></span><h3>{title}</h3><p>{description}</p>{index < cppProcess.length - 1 && <ArrowRight className="cpp-process-arrow" aria-hidden="true" />}</li>)}</ol>
      </section>
      <section className="cpp-strengths-section section">
        <div className="cpp-strengths-intro"><p className="section-kicker">Why Choose C&K</p><h2>A Practical and Engineering-Focused Approach</h2></div>
        <div className="cpp-strengths-grid">{cppStrengths.map(({ icon: Icon, title, description }) => <article key={title}><Icon aria-hidden="true" /><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>
      <section className="services-cta section cpp-service-cta">
        <Code2 aria-hidden="true" />
        <div><h2>C++ Engineering Expertise</h2><p>Share your requirement and get a practical, time-bound plan.</p></div>
        <Link className="button button-cta" to={`/contact?service=${service.slug}`}>Discuss Your C++ Project <ArrowRight size={17} /></Link>
      </section>
    </div>
  )
}

function DesktopApplicationPage({ service }: { service: typeof services[number] }) {
  return (
    <div className="service-detail-page desktop-service-page">
      <ServicePageHero
        eyebrow="Desktop Application Development"
        title="Desktop Application Development (C# / WPF)"
        description="Custom Windows desktop applications designed to simplify business operations and improve productivity."
        heroVisual={
          <>
            <div className="desktop-dashboard">
              <div className="desktop-dashboard-sidebar">
                <strong><Monitor aria-hidden="true" /> Business Manager</strong>
                {['Dashboard', 'Sales', 'Inventory', 'Customers', 'Reports', 'Settings'].map((item) => <span key={item}>{item}</span>)}
              </div>
              <div className="desktop-dashboard-main">
                <div className="desktop-dashboard-title"><strong>Business Dashboard</strong><span>•••</span></div>
                <div className="desktop-dashboard-stats"><span><small>Today&apos;s Sales</small><b>Overview</b></span><span><small>Orders</small><b>Summary</b></span><span><small>Stock Alerts</small><b>Inventory</b></span></div>
                <div className="desktop-dashboard-chart"><span>Sales Trend</span><div aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></div></div>
              </div>
            </div>
            <span className="desktop-hero-chip"><Code2 aria-hidden="true" /><b>C#</b></span>
            <span className="desktop-hero-chip desktop-hero-chip-wpf"><Monitor aria-hidden="true" /><b>WPF</b></span>
            <span className="desktop-hero-chip desktop-hero-chip-windows"><Laptop aria-hidden="true" /><b>Windows</b></span>
          </>
        }
      >
        <div className="service-page-hero-actions">
          <Link className="button button-primary" to={`/contact?service=${service.slug}`}>Discuss Your Requirement <ArrowRight size={17} /></Link>
          <Link className="button button-outline" to={`/contact?service=${service.slug}`}><MessageCircle size={16} /> Get a Consultation</Link>
        </div>
      </ServicePageHero>
      <section className="desktop-overview section">
        <div className="desktop-overview-copy">
          <p className="section-kicker">Service Overview</p>
          <h2>Business-Focused Desktop Applications</h2>
          <p>We develop, enhance, and maintain Windows desktop applications using C# and WPF that fit your business workflows and operational requirements.</p>
          <p>From new applications to modernizing existing systems, we build reliable, user-friendly, and maintainable desktop software.</p>
        </div>
        <div className="desktop-offer-panel">
          <p className="section-kicker">What We Offer</p>
          <ul>{desktopOfferings.map((offering) => <li key={offering}><CheckCircle2 aria-hidden="true" />{offering}</li>)}</ul>
        </div>
      </section>
      <section className="desktop-context-section section">
        <article className="desktop-stack-panel">
          <p className="section-kicker">Technology Stack</p>
          <ul aria-label="Desktop application technology stack">{desktopTechnologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
        </article>
        <article className="desktop-solutions-panel">
          <p className="section-kicker">Solutions We Can Build</p>
          <div>{desktopSolutions.map(({ icon: Icon, title }) => <div key={title}><Icon aria-hidden="true" /><h3>{title}</h3></div>)}</div>
        </article>
      </section>
      <section className="desktop-process-section section">
        <p className="section-kicker">Our Development Process</p>
        <ol>{desktopProcess.map(({ icon: Icon, title, description }, index) => <li key={title}><span className="desktop-process-icon"><Icon aria-hidden="true" /></span><h3>{title}</h3><p>{description}</p>{index < desktopProcess.length - 1 && <ArrowRight className="desktop-process-arrow" aria-hidden="true" />}</li>)}</ol>
      </section>
      <section className="desktop-use-cases-section section">
        <p className="section-kicker">Typical Use Cases</p>
        <div>{desktopUseCases.map(({ icon: Icon, title, description }) => <article key={title}><Icon aria-hidden="true" /><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>
      <section className="services-cta section desktop-service-cta">
        <Monitor aria-hidden="true" />
        <div><h2>Need a Custom Desktop Application?</h2><p>Let&apos;s discuss your business workflow and build a solution that fits your needs.</p></div>
        <Link className="button button-cta" to={`/contact?service=${service.slug}`}>Discuss Your Project <ArrowRight size={17} /></Link>
      </section>
    </div>
  )
}

function PythonApiPage({ service }: { service: typeof services[number] }) {
  return (
    <div className="service-detail-page python-service-page">
      <ServicePageHero
        eyebrow="Python & API Development"
        title="Python & API Development"
        description="Build reliable backend systems, REST APIs, and integrations that connect your applications, data, and business processes."
        heroVisual={
          <>
            <div className="python-laptop">
              <div className="python-laptop-bar"><i /><i /><i /><span>service / api.py</span></div>
              <pre><code><span>from</span> fastapi <span>import</span> FastAPI{'\n\n'}app = FastAPI(title=<b>&quot;Business API&quot;</b>){'\n\n'}<span>@app.get</span>(<b>&quot;/health&quot;</b>){'\n'}<span>def</span> health(): {'{'}{'\n'}  <span>return</span> {'{'}<b>&quot;status&quot;</b>: <b>&quot;ok&quot;</b>{'}'}{'\n'}{'}'}{'\n\n'}<span>@app.get</span>({'"/items/{item_id}"'}){'\n'}<span>def</span> get_item(item_id: int): {'{'}{'\n'}  <span>return</span> {'{'}<b>&quot;item_id&quot;</b>: item_id{'}'}{'\n'}{'}'}</code></pre>
            </div>
            <span className="python-hero-chip"><Code2 aria-hidden="true" /><b>Python</b></span>
            <span className="python-hero-chip python-hero-chip-fastapi"><Zap aria-hidden="true" /><b>FastAPI</b></span>
            <span className="python-hero-chip python-hero-chip-rest"><Globe2 aria-hidden="true" /><b>REST API</b></span>
            <span className="python-hero-chip python-hero-chip-integration"><CloudCog aria-hidden="true" /><b>Integration</b></span>
          </>
        }
      >
        <div className="service-page-hero-actions">
          <Link className="button button-primary" to={`/contact?service=${service.slug}`}>Discuss Your Requirement <ArrowRight size={17} /></Link>
          <Link className="button button-outline" to={`/contact?service=${service.slug}`}><MessageCircle size={16} /> Get a Consultation</Link>
        </div>
      </ServicePageHero>
      <section className="python-overview section">
        <div className="python-overview-copy">
          <p className="section-kicker">Service Overview</p>
          <h2>Robust Backend & API Solutions with Python</h2>
          <p>We develop scalable, secure, and maintainable backend applications and REST APIs using Python and modern frameworks such as FastAPI.</p>
          <p>Our solutions help automate operations, integrate systems, and build reliable services for web, desktop, or mobile applications.</p>
        </div>
        <div className="python-offer-panel">
          <p className="section-kicker">What We Offer</p>
          <ul>{pythonOfferings.map((offering) => <li key={offering}><CheckCircle2 aria-hidden="true" />{offering}</li>)}</ul>
        </div>
      </section>
      <section className="python-context-section section">
        <article className="python-stack-panel">
          <p className="section-kicker">Technology Stack</p>
          <ul aria-label="Python and API technology stack">{pythonTechnologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
        </article>
        <article className="python-use-cases-panel">
          <p className="section-kicker">Typical Use Cases</p>
          <div>{pythonUseCases.map(({ icon: Icon, title, description }) => <section key={title}><span><Icon aria-hidden="true" /></span><div><h3>{title}</h3><p>{description}</p></div></section>)}</div>
        </article>
      </section>
      <section className="python-process-section section">
        <p className="section-kicker">Our Development Process</p>
        <ol>{pythonProcess.map(({ icon: Icon, title, description }, index) => <li key={title}><span className="python-process-icon"><Icon aria-hidden="true" /></span><h3>{title}</h3><p>{description}</p>{index < pythonProcess.length - 1 && <ArrowRight className="python-process-arrow" aria-hidden="true" />}</li>)}</ol>
      </section>
      <section className="python-benefits-section section">
        <div className="python-benefits-intro"><p className="section-kicker">Why Choose C&K</p><h2>Reliable, Practical and Scalable Solutions</h2></div>
        <div>{pythonBenefits.map(({ icon: Icon, title, description }) => <article key={title}><Icon aria-hidden="true" /><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>
      <section className="services-cta section python-service-cta">
        <CloudCog aria-hidden="true" />
        <div><h2>Build or Integrate Your Next Python Solution</h2><p>Let&apos;s discuss your API, integration, or automation requirements.</p></div>
        <Link className="button button-cta" to={`/contact?service=${service.slug}`}>Discuss Your Project <ArrowRight size={17} /></Link>
      </section>
    </div>
  )
}

function AiAutomationPage({ service }: { service: typeof services[number] }) {
  return (
    <div className="service-detail-page ai-service-page">
      <ServicePageHero
        eyebrow="AI & Automation"
        title="AI & Automation Solutions"
        description="Integrate AI capabilities and automate business processes to improve productivity, reduce manual work, and turn information into actionable results."
        heroVisual={
          <>
            <div className="ai-demo-window">
              <div className="ai-demo-sidebar"><Sparkles aria-hidden="true" /><span>AI Workspace</span></div>
              <div className="ai-demo-content">
                <div className="ai-demo-heading"><span className="ai-demo-mark"><Bot aria-hidden="true" /></span><div><strong>AI Assistant</strong><small>Business workflow support</small></div></div>
                <ul>{['Analyze Documents', 'Extract Information', 'Automate Workflows', 'Generate Reports'].map((task) => <li key={task}><CheckCircle2 aria-hidden="true" />{task}</li>)}</ul>
              </div>
            </div>
            <span className="ai-hero-chip"><Bot aria-hidden="true" /><b>AI Integration</b></span>
            <span className="ai-hero-chip ai-hero-chip-process"><Zap aria-hidden="true" /><b>Process Automation</b></span>
            <span className="ai-hero-chip ai-hero-chip-docs"><ClipboardList aria-hidden="true" /><b>Document Processing</b></span>
            <span className="ai-hero-chip ai-hero-chip-insights"><Sparkles aria-hidden="true" /><b>Intelligent Insights</b></span>
          </>
        }
      >
        <div className="service-page-hero-actions">
          <Link className="button button-primary" to={`/contact?service=${service.slug}`}>Discuss an Automation Idea <ArrowRight size={17} /></Link>
          <a className="button button-outline" href="#ai-use-cases"><Layers size={16} /> Explore Use Cases</a>
        </div>
      </ServicePageHero>
      <section className="ai-overview section">
        <div className="ai-overview-copy">
          <p className="section-kicker">Service Overview</p>
          <h2>Make Business Processes Smarter with AI</h2>
          <p>We help businesses identify practical opportunities to use AI and automation to simplify tasks, improve accuracy, and provide faster access to information.</p>
          <p>Our focus is on delivering focused, usable solutions that work with your existing tools and business workflows.</p>
        </div>
        <div className="ai-offer-panel">
          <p className="section-kicker">What We Offer</p>
          <ul>{aiOfferings.map((offering) => <li key={offering}><CheckCircle2 aria-hidden="true" />{offering}</li>)}</ul>
        </div>
      </section>
      <section className="ai-context-section section" id="ai-use-cases">
        <article className="ai-stack-panel">
          <p className="section-kicker">Technology & Platforms</p>
          <ul aria-label="AI and automation technologies">{aiTechnologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
        </article>
        <article className="ai-use-cases-panel">
          <p className="section-kicker">Example Use Cases</p>
          <div>{aiUseCases.map(({ icon: Icon, title, description }) => <section key={title}><span><Icon aria-hidden="true" /></span><div><h3>{title}</h3><p>{description}</p></div></section>)}</div>
        </article>
      </section>
      <section className="ai-process-section section">
        <p className="section-kicker">Our Approach</p>
        <ol>{aiProcess.map(({ icon: Icon, title, description }, index) => <li key={title}><span className="ai-process-icon"><Icon aria-hidden="true" /></span><h3>{title}</h3><p>{description}</p>{index < aiProcess.length - 1 && <ArrowRight className="ai-process-arrow" aria-hidden="true" />}</li>)}</ol>
      </section>
      <section className="ai-principles-section section">
        <div className="ai-principles-intro"><p className="section-kicker">Why Choose C&K</p><h2>Practical and Result-Oriented AI</h2></div>
        <div>{aiPrinciples.map(({ icon: Icon, title, description }) => <article key={title}><Icon aria-hidden="true" /><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>
      <section className="services-cta section ai-service-cta">
        <Bot aria-hidden="true" />
        <div><h2>Explore an AI or Automation Opportunity</h2><p>Tell us about your process and let&apos;s identify a practical solution together.</p></div>
        <Link className="button button-cta" to={`/contact?service=${service.slug}`}>Discuss Your Idea <ArrowRight size={17} /></Link>
      </section>
    </div>
  )
}

function SoftwareMaintenancePage({ service }: { service: typeof services[number] }) {
  return (
    <div className="service-detail-page maintenance-service-page">
      <ServicePageHero
        eyebrow="Software Maintenance"
        title="Software Maintenance & Technical Consulting"
        description="Keep your software reliable, secure, and effective with expert maintenance, troubleshooting, and practical technical guidance."
        heroVisual={
          <>
            <div className="maintenance-device">
              <div className="maintenance-device-bar"><i /><i /><i /><span>application / support</span></div>
              <div className="maintenance-device-content">
                <div className="maintenance-device-icon"><Wrench aria-hidden="true" /></div>
                <div className="maintenance-device-list">
                  {['Troubleshoot Issues', 'Fix & Enhance', 'Improve Performance', 'Ongoing Support'].map((task) => <span key={task}><CheckCircle2 aria-hidden="true" />{task}</span>)}
                </div>
              </div>
            </div>
            <span className="maintenance-hero-chip"><Wrench aria-hidden="true" /><b>Troubleshooting</b></span>
            <span className="maintenance-hero-chip maintenance-hero-chip-code"><Code2 aria-hidden="true" /><b>Code Review</b></span>
            <span className="maintenance-hero-chip maintenance-hero-chip-performance"><Zap aria-hidden="true" /><b>Performance Tuning</b></span>
            <span className="maintenance-hero-chip maintenance-hero-chip-support"><Layers aria-hidden="true" /><b>Ongoing Maintenance</b></span>
          </>
        }
      >
        <div className="service-page-hero-actions">
          <Link className="button button-primary" to={`/contact?service=${service.slug}`}>Get Technical Support <ArrowRight size={17} /></Link>
          <Link className="button button-outline" to={`/contact?service=${service.slug}`}><ClipboardList size={16} /> Schedule a Consultation</Link>
        </div>
      </ServicePageHero>
      <section className="maintenance-overview section">
        <div className="maintenance-overview-copy">
          <p className="section-kicker">Service Overview</p>
          <h2>Reliable Support for Your Software</h2>
          <p>Existing software needs ongoing attention to remain stable, secure, and useful. We help you troubleshoot issues, enhance functionality, and extend the life of your applications.</p>
          <p>Our technical consulting also helps you make informed decisions on architecture, code quality, and future improvements.</p>
        </div>
        <div className="maintenance-offer-panel">
          <p className="section-kicker">What We Offer</p>
          <ul>{maintenanceOfferings.map((offering) => <li key={offering}><CheckCircle2 aria-hidden="true" />{offering}</li>)}</ul>
        </div>
      </section>
      <section className="maintenance-context-section section">
        <article className="maintenance-expertise-panel">
          <p className="section-kicker">Areas of Expertise</p>
          <ul aria-label="Software maintenance areas of expertise">{maintenanceExpertise.map((area) => <li key={area}>{area}</li>)}</ul>
        </article>
        <article className="maintenance-engagement-panel">
          <p className="section-kicker">Engagement Models</p>
          <div>{maintenanceEngagements.map(({ icon: Icon, title, description }) => <section key={title}><Icon aria-hidden="true" /><div><h3>{title}</h3><p>{description}</p></div></section>)}</div>
        </article>
      </section>
      <section className="maintenance-process-section section">
        <p className="section-kicker">Our Process</p>
        <ol>{maintenanceProcess.map(({ icon: Icon, title, description }, index) => <li key={title}><span className="maintenance-process-icon"><Icon aria-hidden="true" /></span><h3>{title}</h3><p>{description}</p>{index < maintenanceProcess.length - 1 && <ArrowRight className="maintenance-process-arrow" aria-hidden="true" />}</li>)}</ol>
      </section>
      <section className="maintenance-benefits-section section">
        <div className="maintenance-benefits-intro"><p className="section-kicker">Why Choose C&K</p><h2>Keep Your Software Running at Its Best</h2></div>
        <div>{maintenanceBenefits.map(({ icon: Icon, title, description }) => <article key={title}><Icon aria-hidden="true" /><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>
      <section className="services-cta section maintenance-service-cta">
        <Monitor aria-hidden="true" />
        <div><h2>Need Support or Technical Guidance?</h2><p>Share your application details and we&apos;ll suggest a practical way forward.</p></div>
        <Link className="button button-cta" to={`/contact?service=${service.slug}`}>Get Technical Support <ArrowRight size={17} /></Link>
      </section>
    </div>
  )
}

function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState<(typeof portfolioFilters)[number]>('All Areas')
  const visibleCards = portfolioCards.filter(({ categories }) => activeFilter === 'All Areas' || categories.includes(activeFilter))

  return (
    <div className="portfolio-page">
      <section className="portfolio-hero">
        <div className="portfolio-hero-content">
          <nav aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><span aria-current="page">Portfolio</span></nav>
          <p className="section-kicker">Portfolio &amp; Capabilities</p>
          <h1>Our Portfolio</h1>
          <p>Explore software engineering, business applications, automation, and integration capabilities—alongside products with their availability clearly stated.</p>
          <div className="portfolio-hero-actions">
            <Link className="button button-primary" to="/contact">Discuss Your Requirements <ArrowRight size={16} /></Link>
            <a className="button button-outline" href="#portfolio-showcase">Explore Capabilities <ArrowRight size={16} /></a>
          </div>
          <p className="portfolio-honesty-note"><CheckCircle2 size={16} aria-hidden="true" /> This is a capability showcase, not a client-case-study archive. Product concepts are labelled.</p>
        </div>
        <div className="portfolio-hero-art" aria-hidden="true">
          <div className="portfolio-hero-window">
            <div className="portfolio-hero-window-bar"><i /><i /><i /><span>Software capabilities</span></div>
            <div className="portfolio-hero-window-body">
              <span className="portfolio-hero-icon"><Code2 /></span>
              <div><strong>Engineering</strong><small>Applications &amp; APIs</small></div>
              <span className="portfolio-hero-icon"><Bot /></span>
              <div><strong>Automation</strong><small>Practical workflows</small></div>
              <span className="portfolio-hero-icon"><Layers /></span>
              <div><strong>Business software</strong><small>Products &amp; integrations</small></div>
            </div>
          </div>
        </div>
      </section>
      <section className="portfolio-showcase-section section" id="portfolio-showcase" aria-labelledby="portfolio-showcase-heading">
        <div className="portfolio-section-heading">
          <div><p className="section-kicker">Capability Showcase</p><h2 id="portfolio-showcase-heading">Engineering ideas for real business needs</h2></div>
          <p>Explore the services, business applications, and product concepts represented here. Availability and implementation status are labelled on each card.</p>
        </div>
        <div className="portfolio-filters" role="group" aria-label="Filter portfolio capabilities">
          {portfolioFilters.map((filter) => <button key={filter} type="button" className={activeFilter === filter ? 'is-active' : ''} aria-pressed={activeFilter === filter} onClick={() => setActiveFilter(filter)}>{filter}</button>)}
        </div>
        <div className="portfolio-cards-grid">
          {visibleCards.map(({ slug, icon: Icon, title, status, description, technologies, previewTitle, previewItems, href, linkLabel }) => (
            <article className={`portfolio-card portfolio-card-${slug}`} key={slug}>
              <div className="portfolio-card-art">
                <div className="portfolio-art-window" aria-hidden="true">
                  <div className="portfolio-art-titlebar"><span /><span /><span /><strong>{previewTitle}</strong></div>
                  <div className="portfolio-art-workspace">
                    <div className="portfolio-art-sidebar"><i /><i /><i /><i /></div>
                    <div className="portfolio-art-screen">
                      <div className="portfolio-art-screen-heading"><span><Icon /></span><i /><i /></div>
                      <div className="portfolio-art-feature-grid">{previewItems.map((item) => <span key={item}>{item}</span>)}</div>
                      <div className="portfolio-art-graph"><i /><i /><i /><i /><i /><i /></div>
                    </div>
                  </div>
                </div>
                <span className="portfolio-art-caption">Illustrative interface</span>
              </div>
              <div className="portfolio-card-content">
                <span className={`portfolio-card-status${status === 'Available product' ? ' is-available' : status === 'Under-development concept' ? ' is-concept' : ''}`}>{status}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <ul className="portfolio-card-tags" aria-label="Technology and focus areas">{technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
                <Link to={href}>{linkLabel} <ArrowRight size={15} aria-hidden="true" /></Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="portfolio-context-section section" aria-labelledby="portfolio-context-heading">
        <div className="portfolio-section-heading">
          <div><p className="section-kicker">Technology &amp; Industry</p><h2 id="portfolio-context-heading">Areas we can help you explore</h2></div>
          <p>Technology choices and workflows are shaped around the requirements and scope of each engagement.</p>
        </div>
        <div className="portfolio-context-grid">
          <article className="portfolio-context-card">
            <h3><Code2 aria-hidden="true" /> Technology Areas</h3>
            <div className="portfolio-context-tags">{['C++', 'Qt', 'C#', 'WPF', 'Python', 'FastAPI', 'REST APIs', 'AI integration', 'Business automation', 'System integrations'].map((technology) => <span key={technology}>{technology}</span>)}</div>
          </article>
          <article className="portfolio-context-card">
            <h3><Layers aria-hidden="true" /> Industry Areas</h3>
            <div className="portfolio-context-tags">{industrySolutions.map(({ title }) => <span key={title}>{title}</span>)}</div>
            <p>These are representative business contexts, not claims of completed client engagements.</p>
          </article>
        </div>
      </section>
      <section className="portfolio-highlights-section section" aria-labelledby="portfolio-highlights-heading">
        <div className="portfolio-section-heading">
          <div><p className="section-kicker">What We Bring</p><h2 id="portfolio-highlights-heading">Practical capability, clearly scoped</h2></div>
        </div>
        <div className="portfolio-highlights-grid">
          <article><Code2 aria-hidden="true" /><h3>Software Engineering</h3><p>Development, debugging, optimization, and maintenance for business software.</p></article>
          <article><Layers aria-hidden="true" /><h3>Business Applications</h3><p>Desktop applications and practical products built around day-to-day workflows.</p></article>
          <article><Bot aria-hidden="true" /><h3>AI &amp; Automation</h3><p>Evaluate useful automation and AI integrations against clear business requirements.</p></article>
          <article><CloudCog aria-hidden="true" /><h3>APIs &amp; Integrations</h3><p>Connect applications and services through backend development and data workflows.</p></article>
        </div>
      </section>
      <section className="services-cta section portfolio-contact-cta">
        <MessageCircle aria-hidden="true" />
        <div><h2>Have a similar requirement?</h2><p>Tell us what you want to build, improve, or connect, and we&apos;ll discuss a practical next step.</p></div>
        <Link className="button button-cta" to="/contact">Discuss Your Project <ArrowRight size={17} /></Link>
      </section>
    </div>
  )
}

function IndustriesPage() {
  return (
    <div className="industries-page">
      <section className="industries-hero">
        <div className="industries-hero-content">
          <nav aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><span aria-current="page">Industries</span></nav>
          <h1>Industries We Serve</h1>
          <p>Practical software solutions and engineering services tailored to industry-specific needs.</p>
          <div className="industries-hero-actions">
            <Link className="button button-primary" to="/contact">Discuss Your Requirements <ArrowRight size={16} /></Link>
            <a className="button button-outline" href="#industry-solutions">Explore Our Solutions <ArrowRight size={16} /></a>
          </div>
        </div>
        <div className="industries-hero-visual">
          <img src="/industries-network.png" alt="Abstract illustration of connected technology, industry, cloud, and healthcare systems" width="1536" height="1024" fetchPriority="high" />
          <div className="industries-hero-glow" aria-hidden="true"><Code2 /></div>
        </div>
      </section>
      <section className="industry-solutions-section section" id="industry-solutions">
        <div className="industry-solutions-heading"><p className="section-kicker">Our Industries</p><h2>Industry-Focused Solutions</h2><p>We combine technology expertise with business understanding to shape reliable, efficient software around different operating needs.</p></div>
        <div className="industry-solutions-grid">
          {industrySolutions.map(({ slug, icon: Icon, title, status, description, workflows, href }) => (
            <article className={`industry-solution-card industry-solution-${slug}`} key={slug}>
              <div className="industry-solution-art" aria-hidden="true"><Icon /></div>
              <div className="industry-solution-content">
                <span className={`industry-solution-status${status === 'Retail POS available' ? ' is-available' : ''}`}>{status}</span>
                <h3><Icon aria-hidden="true" />{title}</h3>
                <p>{description}</p>
                <ul>{workflows.map((workflow) => <li key={workflow}><CheckCircle2 aria-hidden="true" />{workflow}</li>)}</ul>
                <Link to={href}>Learn More <ArrowRight size={15} aria-hidden="true" /></Link>
              </div>
            </article>
          ))}
        </div>
        <p className="industry-solutions-note">Product availability varies. Workflows shown for under-development products are proposed concepts; custom solutions are scoped to individual requirements.</p>
      </section>
      <section className="other-industries-section section">
        <div className="other-industries-intro"><p className="section-kicker">Other Industries</p><h2>Also Serving Other Business Needs</h2></div>
        <div className="other-industries-grid">{additionalIndustries.map(({ icon: Icon, title }) => <article key={title}><Icon aria-hidden="true" /><h3>{title}</h3></article>)}</div>
      </section>
      <section className="industry-benefits-section section">
        <div className="industry-benefits-intro"><p className="section-kicker">Why Our Industry Solutions Work</p><h2>Practical Technology, Grounded in Your Business</h2></div>
        <div className="industry-benefits-grid">{industryBenefits.map(({ icon: Icon, title, description }) => <article key={title}><Icon aria-hidden="true" /><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>
      <section className="services-cta section industry-contact-cta">
        <Wrench aria-hidden="true" />
        <div><h2>Need a Solution for Your Industry?</h2><p>Tell us about your business and we&apos;ll help explore a practical approach.</p></div>
        <Link className="button button-cta" to="/contact">Discuss Your Requirements <ArrowRight size={17} /></Link>
      </section>
    </div>
  )
}

function ContactPage() {
  const location = useLocation()
  const searchParams = new URLSearchParams(location.search)
  const preselectedService = searchParams.get('service') ?? ''
  const selectedProduct = homeProducts.find(({ slug }) => slug === searchParams.get('product'))
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle')
  const [whatsappLink, setWhatsappLink] = useState(whatsappUrl)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    if (String(formData.get('website') ?? '')) return
    const name = String(formData.get('name') ?? '')
    const email = String(formData.get('email') ?? '')
    const service = String(formData.get('service') ?? 'General enquiry')
    const message = String(formData.get('message') ?? '')
    const phone = String(formData.get('phone') ?? '')
    const contactMethod = String(formData.get('contactMethod') ?? 'email')
    const product = String(formData.get('product') ?? '')
    const whatsappMessage = encodeURIComponent(`Hello C&K Global,\n\nName: ${name}\nEmail: ${email}${phone ? `\nPhone: ${phone}` : ''}\nService: ${service}${product ? `\nProduct interest: ${product}` : ''}\nPreferred contact: ${contactMethod}\n\n${message}`)
    setSubmitStatus('sending')
    setWhatsappLink(`${whatsappUrl}?text=${whatsappMessage}`)

    try {
      const response = await fetch('https://formsubmit.co/ajax/support@ckglobals.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, phone, contactMethod, service, product, message, _subject: `New ${product || service} enquiry from ${name}`, _template: 'table', _captcha: 'true', _honey: '' }),
      })
      const result = await response.json() as { success?: boolean | string; message?: string }
      if (!response.ok) throw new Error('Unable to submit enquiry')
      if (result.success !== true && result.success !== 'true') {
        if (result.message?.toLowerCase().includes('activation')) { setSubmitStatus('activation'); return }
        throw new Error(result.message || 'Unable to submit enquiry')
      }
      setSubmitStatus('success')
      form.reset()
    } catch { setSubmitStatus('error') }
  }

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero-content">
          <nav aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><span aria-current="page">Contact</span></nav>
          <h1>Contact Us</h1>
          <p>Let&apos;s discuss your requirements and explore how we can work together.</p>
          <div className="contact-hero-actions">
            <a className="button button-primary" href="#contact-form"><MessageCircle size={16} aria-hidden="true" /> Discuss Your Project</a>
            <a className="button button-outline" href="mailto:support@ckglobals.com?subject=Schedule%20a%20call"><CalendarDays size={16} aria-hidden="true" /> Schedule a Call</a>
          </div>
        </div>
        <div className="contact-hero-visual" aria-hidden="true">
          <span className="contact-hero-symbol"><Phone /></span>
          <span className="contact-hero-symbol"><Mail /></span>
          <span className="contact-hero-symbol"><CalendarDays /></span>
          <span className="contact-hero-symbol"><MessageCircle /></span>
        </div>
      </section>

      <section className="contact-content-section" aria-label="Contact form and information">
        <div className="contact-main-grid">
          <form id="contact-form" className="contact-form" onSubmit={handleSubmit} aria-labelledby="contact-form-heading">
            <div className="contact-form-heading">
              <p className="section-kicker">Get in touch</p>
              <h2 id="contact-form-heading">Send Us a Message</h2>
              <p>Share your requirements, and we&apos;ll get back to you soon.</p>
            </div>
            {selectedProduct && <p className="product-enquiry-note">Product interest: <strong>{selectedProduct.title}</strong></p>}
            <div className="field-row"><label>Name<input type="text" name="name" autoComplete="name" placeholder="Your name" required /></label><label>Email<input type="email" name="email" autoComplete="email" placeholder="you@example.com" required /></label></div>
            <div className="field-row"><label>Phone (optional)<input type="tel" name="phone" autoComplete="tel" placeholder="+91..." /></label><label>Preferred contact<select name="contactMethod" defaultValue="email"><option value="email">Email</option><option value="whatsapp">WhatsApp</option><option value="phone">Phone</option></select></label></div>
            <label>Service<select name="service" defaultValue={preselectedService} required><option value="" disabled>Select a service</option>{services.map((service) => <option value={service.slug} key={service.slug}>{service.title}</option>)}<option value="general">General enquiry</option></select></label>
            {selectedProduct && <input type="hidden" name="product" value={selectedProduct.title} />}
            <label className="honey-field" aria-hidden="true">Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
            <label>How can we help?<textarea name="message" rows={3} placeholder="Tell us a little about your challenge" required /></label>
            <label className="consent-field"><input type="checkbox" required /> <span>I agree to the processing of my enquiry as described in the <Link to="/privacy">Privacy Policy</Link>.</span></label>
            <button className="button button-dark" type="submit" disabled={submitStatus === 'sending'}>{submitStatus === 'sending' ? 'Sending...' : 'Send enquiry'}{submitStatus !== 'sending' && <ArrowRight size={18} />}</button>
            {submitStatus === 'success' && <div className="form-success" role="status"><CheckCircle2 size={20} aria-hidden="true" /><p>Your enquiry was sent successfully by email.</p><a className="whatsapp-button" href={whatsappLink} target="_blank" rel="noreferrer">Send on WhatsApp <ArrowRight size={17} /></a></div>}
            {submitStatus === 'error' && <p className="form-error" role="alert">We could not send your enquiry. Please email support@ckglobals.com or use WhatsApp.</p>}
            {submitStatus === 'activation' && <div className="form-error" role="alert"><p>Email delivery is being activated. Please continue on WhatsApp.</p><a className="whatsapp-button" href={whatsappLink} target="_blank" rel="noreferrer">Continue on WhatsApp <ArrowRight size={17} /></a></div>}
          </form>

          <aside className="contact-sidebar">
            <section className="contact-information-card" aria-labelledby="contact-information-heading">
              <h2 id="contact-information-heading">Contact Information</h2>
              <a href="mailto:support@ckglobals.com"><span className="contact-info-icon"><Mail aria-hidden="true" /></span><span><strong>Email</strong><small>support@ckglobals.com</small></span></a>
              <a href="https://ckglobals.com"><span className="contact-info-icon is-web"><Globe2 aria-hidden="true" /></span><span><strong>Website</strong><small>ckglobals.com</small></span></a>
              <a href="tel:+919985727179"><span className="contact-info-icon is-phone"><Phone aria-hidden="true" /></span><span><strong>Phone</strong><small>+91 99857 27179</small></span></a>
              <div className="contact-hours"><span className="contact-info-icon is-hours"><Clock3 aria-hidden="true" /></span><span><strong>Business Hours</strong><small>Mon – Sat, 9:00 AM – 6:00 PM (IST)</small></span></div>
            </section>

            <section className="contact-connect-card" aria-labelledby="contact-connect-heading">
              <h2 id="contact-connect-heading">Connect with Us</h2>
              <div className="contact-channel-links">
                <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Message C and K Global on WhatsApp"><MessageCircle /></a>
                <a href="mailto:support@ckglobals.com" aria-label="Email C and K Global"><Mail /></a>
                <a href="https://ckglobals.com" aria-label="Visit C and K Global website"><Globe2 /></a>
                <a href="tel:+919985727179" aria-label="Call C and K Global"><Phone /></a>
              </div>
              <a className="whatsapp-qr" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Open WhatsApp chat with C and K Global">
                <span className="qr-code"><QRCodeSVG value={whatsappUrl} size={88} level="H" marginSize={1} title="C&K Global WhatsApp QR code" /></span>
                <span className="qr-copy"><strong>Prefer a quick message?</strong><small>Scan to open our WhatsApp chat.</small></span>
              </a>
            </section>

            <section className="contact-schedule-card" aria-labelledby="contact-schedule-heading">
              <CalendarDays aria-hidden="true" />
              <div><h2 id="contact-schedule-heading">Prefer a quick discussion?</h2><p>Email us to arrange a convenient time to talk through your requirements.</p></div>
              <a href="mailto:support@ckglobals.com?subject=Schedule%20a%20call">Schedule a Call <ArrowRight size={16} aria-hidden="true" /></a>
            </section>
          </aside>
        </div>
      </section>

      <section className="contact-inquiry-section" aria-labelledby="contact-inquiry-heading">
        <div className="contact-section-heading"><p className="section-kicker">Inquiry Options</p><h2 id="contact-inquiry-heading">How can we help?</h2></div>
        <div className="contact-inquiry-grid">
          <Link to="/contact?service=general#contact-form"><Code2 aria-hidden="true" /><h3>New Project</h3><p>Build a new application or solution from scratch.</p></Link>
          <Link to="/contact?service=general&product=retail-pos#contact-form"><ShoppingCart aria-hidden="true" /><h3>Product Demo</h3><p>Ask about the available Retail POS product.</p></Link>
          <Link to="/contact?service=software-maintenance#contact-form"><Wrench aria-hidden="true" /><h3>Support &amp; Maintenance</h3><p>Get help, fixes, or ongoing application support.</p></Link>
          <Link to="/contact?service=general#contact-form"><MessageCircle aria-hidden="true" /><h3>Consulting</h3><p>Discuss architecture, technology, or improvement ideas.</p></Link>
        </div>
      </section>

      <section className="contact-location-section" aria-labelledby="contact-location-heading">
        <div className="contact-section-heading"><p className="section-kicker">Our Location</p><h2 id="contact-location-heading">Based in Hyderabad</h2></div>
        <div className="contact-location-grid">
          <article className="contact-location-card"><span><MapPin aria-hidden="true" /></span><div><h3>Hyderabad, Telangana, India</h3><p>We are based in Hyderabad and work with clients across India.</p></div></article>
          <div className="contact-map-illustration" role="img" aria-label="Illustrative location map marking Hyderabad, Telangana, India">
            <span className="contact-map-park contact-map-park-one" />
            <span className="contact-map-park contact-map-park-two" />
            <span className="contact-map-road contact-map-road-one" />
            <span className="contact-map-road contact-map-road-two" />
            <span className="contact-map-road contact-map-road-three" />
            <span className="contact-map-river" />
            <span className="contact-map-label"><MapPin aria-hidden="true" /><strong>Hyderabad</strong></span>
            <small>Illustrative map</small>
          </div>
        </div>
      </section>
    </div>
  )
}

function LegalPage({ type }: { type: 'privacy' | 'terms' }) {
  const privacy = type === 'privacy'
  return (
    <article className="legal-page section section-view">
      <p className="section-kicker">Legal</p><h1>{privacy ? 'Privacy Policy' : 'Website Terms'}</h1><p className="legal-updated">Effective 30 August 2026</p>
      {privacy ? <>
        <h2>Information we collect</h2><p>When you submit an enquiry, we collect the name, email address, service interest, and message you provide.</p>
        <h2>How we use information</h2><p>We use this information to respond to enquiries, provide requested information, and maintain appropriate business records. Form submissions are processed by FormSubmit for delivery to our support inbox.</p>
        <h2>Optional analytics</h2><p>Analytics is not loaded until you accept optional analytics in the consent banner. If declined or dismissed by leaving analytics disabled, Google Analytics configuration will not run.</p>
        <h2>Sharing and retention</h2><p>We do not sell personal information. Information may be handled by service providers necessary to operate this website and deliver enquiries. We retain enquiry information only as long as reasonably required for business and legal purposes.</p>
        <h2>Your choices</h2><p>You may request access, correction, or deletion of enquiry information by emailing <a href="mailto:support@ckglobals.com">support@ckglobals.com</a>. WhatsApp interactions are also subject to WhatsApp&apos;s privacy terms.</p>
      </> : <>
        <h2>Website use</h2><p>This website provides general information about {companyName} and its services. You may use it only for lawful purposes.</p>
        <h2>No professional commitment</h2><p>Website content and enquiry responses do not create a binding service agreement. Services, scope, pricing, and timelines are confirmed only through a written agreement.</p>
        <h2>Intellectual property</h2><p>Website text, branding, design, and original materials belong to {companyName} or their respective licensors and may not be reused without permission.</p>
        <h2>Availability and liability</h2><p>We aim to keep information accurate and the website available, but do not warrant uninterrupted access. To the extent permitted by law, we are not liable for losses arising solely from reliance on general website information.</p>
      </>}
      <h2>Contact</h2><p>Questions can be sent to <a href="mailto:support@ckglobals.com">support@ckglobals.com</a>.</p>
    </article>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-company"><Link className="brand footer-brand" to="/" aria-label="C&K Global Solutions home"><img className="brand-logo" src="/ck-global-solutions-logo.png" alt="" /></Link><p>Custom software, business applications, and practical automation for growing businesses.</p><a className="footer-profile" href="/CK_Global_Solutions_Company_Profile_Updated_Draft.pdf" download>Company Profile <Download size={14} aria-hidden="true" /></a></div>
      <div className="footer-column"><h2>Company</h2><Link to="/about">About Us</Link><Link to="/industries">Industries</Link><Link to="/portfolio">Portfolio</Link><Link to="/careers">Careers</Link></div>
      <div className="footer-column"><h2>Services</h2>{services.map(({ slug, title }) => <Link to={`/services/${slug}`} key={slug}>{title}</Link>)}</div>
      <div className="footer-column"><h2>Products</h2>{homeProducts.map(({ slug, title }) => <Link to={`/products#${slug}`} key={slug}>{title.replace('C&K ', '')}</Link>)}</div>
      <div className="footer-column footer-contact"><h2>Contact</h2><a href="mailto:support@ckglobals.com"><Mail size={15} /> support@ckglobals.com</a><a href="https://ckglobals.com"><Globe2 size={15} /> ckglobals.com</a><span><UsersRound size={15} /> +91 99857 27179</span><small>Mon – Sat, 9:00 AM – 6:00 PM (IST)</small></div>
      <div className="footer-end"><span>© {new Date().getFullYear()} C&K Global Solutions. All rights reserved.</span><span><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms of Use</Link></span></div>
    </footer>
  )
}

function CareersPage() {
  return (
    <section className="legal-page section section-view">
      <p className="section-kicker">Careers</p><h1>Build useful work with C&K.</h1>
      <p>We welcome interest from professionals across software engineering, application support, quality engineering, AI integration, and business development.</p>
      <h2>How to apply</h2><p>Send your résumé, area of interest, location, notice period, and salary expectations to <a href="mailto:support@ckglobals.com">support@ckglobals.com</a>.</p>
      <h2>Current opportunities</h2><p>There are no publicly listed openings at this time. Suitable applications are retained only when you indicate that this is permitted.</p>
    </section>
  )
}

function NotFoundPage() {
  return (
    <section className="legal-page section section-view not-found">
      <p className="section-kicker">404</p><h1>Page not found.</h1><p>The requested page may have moved or no longer exists.</p>
      <Link className="button button-primary" to="/">Return home <ArrowRight size={18} /></Link>
    </section>
  )
}

function AnalyticsConsent() {
  const [visible, setVisible] = useState(() => {
    const consent = window.localStorage.getItem('ck-analytics-consent')
    return Boolean(import.meta.env.VITE_GA_MEASUREMENT_ID) && consent === null
  })
  if (!visible) return null
  const choose = (value: 'accepted' | 'declined') => {
    window.localStorage.setItem('ck-analytics-consent', value)
    setVisible(false)
  }
  return <aside className="consent-banner" aria-label="Analytics consent"><p>We use optional analytics to understand website usage and improve the experience.</p><div><button type="button" onClick={() => choose('accepted')}>Accept analytics</button><button type="button" onClick={() => choose('declined')}>Decline</button></div></aside>
}

export default function Site() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  usePageMetadata()
  return <div className="site-shell"><a className="skip-link" href="#main-content">Skip to content</a><Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} /><main id="main-content"><Routes><Route path="/" element={<HomePage />} /><Route path="/about" element={<AboutPage />} /><Route path="/services" element={<ServicesPage />} /><Route path="/services/:slug" element={<ServiceDetailPage />} /><Route path="/products" element={<ProductsPage />} /><Route path="/products/:slug" element={<ProductDetailPage />} /><Route path="/industries" element={<IndustriesPage />} /><Route path="/portfolio" element={<PortfolioPage />} /><Route path="/contact" element={<ContactPage />} /><Route path="/careers" element={<CareersPage />} /><Route path="/privacy" element={<LegalPage type="privacy" />} /><Route path="/terms" element={<LegalPage type="terms" />} /><Route path="*" element={<NotFoundPage />} /></Routes></main><Footer />{!menuOpen && pathname !== '/contact' && pathname !== '/' && pathname !== '/about' && pathname !== '/industries' && pathname !== '/portfolio' && !pathname.startsWith('/services/') && pathname !== '/services' && !pathname.startsWith('/products') && <Link className="mobile-contact" to="/contact">Let&apos;s talk <ArrowRight size={16} aria-hidden="true" /></Link>}<AnalyticsConsent /></div>
}