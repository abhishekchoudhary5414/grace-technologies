import { ServiceDetail, IndustryItem, StepItem } from '@/types';

export const SERVICES_DATA: ServiceDetail[] = [
  {
    id: 'ai-automation',
    number: '01',
    title: 'AI & Business Automation',
    shortTitle: 'AI & Business Automation',
    tagline: 'Intelligence That Works for Your Business.',
    headline: 'AI & Business Automation',
    description:
      'Transform repetitive tasks and complex workflows into intelligent, connected processes through practical AI implementation and business automation.',
    route: '/services/ai-business-automation',
    capabilities: [
      {
        title: 'AI Chatbots & Conversational Interfaces',
        description: 'Build intelligent conversational experiences that answer queries, assist users and streamline customer interactions across digital channels.',
      },
      {
        title: 'AI Voice Agents & Customer Interaction Automation',
        description: 'Automate customer conversations, handle inquiries, manage routine interactions and streamline voice-based support through intelligent AI agents.',
      },
      {
        title: 'Document Processing & Information Extraction',
        description: 'Extract, classify and validate information from business documents to reduce manual effort and improve data accuracy.',
      },
      {
        title: 'Business Process Automation',
        description: 'Automate repetitive business operations and workflows to improve efficiency, reduce manual intervention and increase productivity.',
      },
      {
        title: 'CRM & ERP Workflow Automation',
        description: 'Automate CRM and ERP activities, synchronize business data and streamline workflows across departments and operational systems.',
      },
      {
        title: 'AI Integration into Existing Business Applications',
        description: 'Integrate AI capabilities into existing applications to enhance functionality, automate tasks and support smarter business decisions.',
      },
      {
        title: 'CRM Integrations',
        description: 'Connect CRM platforms with business applications to streamline sales pipelines, customer data, marketing activities and service operations.',
      },
      {
        title: 'ERP Integrations',
        description: 'Integrate ERP systems with business platforms to synchronize financial, inventory, procurement and operational data across departments.',
      },
    ],
    benefits: [
      {
        title: 'Dramatic Cost Reduction',
        description: 'Reclaim hundreds of hours monthly by offloading repetitive human workflows to high-precision automated systems.',
      },
      {
        title: 'Zero Human Ingestion Error',
        description: 'Achieve near-perfect accuracy across invoice intake, document verification, and cross-system data synchronisation.',
      },
      {
        title: '24/7 Operational Agility',
        description: 'Intelligent systems work unceasingly around the clock, fielding inquiries and processing data in real time.',
      },
      {
        title: 'Accelerated Team Velocity',
        description: 'Free up high-value personnel to focus on client strategy, creative problem solving, and revenue growth.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Process Mapping',
        description: 'Identifying high-friction repetitive bottlenecks across your existing operational and administrative workflows.',
      },
      {
        step: '02',
        title: 'Architecture & Model Selection',
        description: 'Designing safe data ingestion pipelines and selecting the optimal AI models with strict data privacy boundaries.',
      },
      {
        step: '03',
        title: 'Implementation & Testing',
        description: 'Developing connectors, configuring validation logic, and simulating edge cases in sandbox environments.',
      },
      {
        step: '04',
        title: 'Deployment & Continuous Learning',
        description: 'Deploying into live production, establishing human-in-the-loop oversight, and refining model accuracy over time.',
      },
    ],
    faqs: [
      {
        question: 'Will our proprietary company data be used to train public AI models?',
        answer: 'Never. We deploy enterprise-grade architectures with strict zero-data-retention agreements and isolated private embeddings ensuring your data remains 100% confidential.',
      },
      {
        question: 'Do we need a massive dataset to get started?',
        answer: 'Not at all. Practical AI automation frequently begins with standard operational documents (PDFs, spreadsheets, email templates) and existing software tools.',
      },
      {
        question: 'Can you integrate AI into our existing legacy software?',
        answer: 'Yes. Using modern APIs, webhooks, and secure integration middleware, we bridge modern AI reasoning with existing legacy ERPs and internal databases.',
      },
      {
        question: 'How do you handle edge cases and mistakes?',
        answer: 'We build "human-in-the-loop" thresholds. When confidence scores fall below pre-set parameters, tasks are gracefully routed to human staff with full context.',
      },
    ],
  },
  {
    id: 'website-development',
    number: '02',
    title: 'Custom Software & Product Engineering',
    shortTitle: 'Custom Software & Product Engineering',
    tagline: 'Build Digital Products Around Your Business.',
    headline: 'Custom Software & Product Engineering',
    description:
      'From new product development to enterprise applications, we engineer digital solutions designed around your requirements, workflows and long-term business objectives.',
    route: '/services/custom-software-product-engineering',
    capabilities: [
      {
        title: 'Custom Web, Android & iOS Application Development',
        description: 'Develop tailored web and mobile applications that address business requirements and deliver intuitive digital experiences.',
      },
      {
        title: 'SaaS Product Development',
        description: 'Design and develop scalable SaaS products, from product architecture and development to deployment and ongoing enhancement.',
      },
      {
        title: 'Enterprise Application Development',
        description: 'Build business-critical applications that streamline complex operations, improve productivity and support organizational requirements.',
      },
      {
        title: 'Business Process Applications',
        description: 'Develop purpose-built applications that digitize business processes, reduce manual tasks and improve operational visibility.',
      },
      {
        title: 'Legacy Application Modernization',
        description: 'Modernize outdated applications to improve performance, usability, maintainability and compatibility with evolving technologies.',
      },
      {
        title: 'Product Architecture & Development',
        description: 'Design robust product architectures and engineering foundations that support functionality, scalability and future development.',
      },
      {
        title: 'Application Enhancement & Optimization',
        description: 'Enhance existing applications through feature development, performance optimization, usability improvements and technical refinements.',
      },
      {
        title: 'Software Maintenance & Support',
        description: 'Maintain business applications through updates, troubleshooting, issue resolution and ongoing technical support.',
      },
    ],
    benefits: [
      {
        title: 'Elevated Brand Prestige',
        description: 'Establish undisputed market authority with British corporate aesthetic refinement and flawless user journeys.',
      },
      {
        title: 'Measurable Conversion Lift',
        description: 'Architected with conversion psychology, streamlined CTAs, and frictionless navigational hierarchies.',
      },
      {
        title: 'Future-Proof Scalability',
        description: 'Engineered with clean codebases and modern component systems that adapt effortlessly as your enterprise expands.',
      },
      {
        title: 'Uncompromised Performance',
        description: 'Near-instantaneous rendering and minimal latency that delight both prospective customers and search engines.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Discovery & Architecture',
        description: 'We audit your objectives, audience profiles, technical requirements, and define the precise digital roadmap.',
      },
      {
        step: '02',
        title: 'UI/UX Prototyping',
        description: 'Designing interactive wireframes and high-fidelity visuals adhering to strict brand design systems.',
      },
      {
        step: '03',
        title: 'Clean-Code Engineering',
        description: 'Full-stack development using Next.js, rigorous TypeScript typing, and modular component separation.',
      },
      {
        step: '04',
        title: 'Testing & Launch',
        description: 'Rigorous cross-browser, cross-device, security, and load testing prior to seamless global deployment.',
      },
    ],
    faqs: [
      {
        question: 'What technologies do you use for web development?',
        answer: 'We specialise in Next.js, React, TypeScript, and modern headless CMS platforms. Every codebase is built with strict architectural standards, prioritizing performance, security, and modularity.',
      },
      {
        question: 'Do you build bespoke solutions or use templates?',
        answer: 'Every Grace Technologies website is crafted bespoke from the ground up to match the unique identity, operational needs, and commercial objectives of your business.',
      },
      {
        question: 'Can you integrate third-party APIs and CRM systems?',
        answer: 'Yes. We routinely build robust integrations with leading CRMs, ERPs, payment gateways, marketing platforms, and proprietary enterprise software.',
      },
      {
        question: 'Who owns the intellectual property and code upon completion?',
        answer: 'Upon project settlement, full ownership of the custom code, digital assets, and repository is transferred completely to your business.',
      },
    ],
  },
  {
    id: 'app-development',
    number: '03',
    title: 'Enterprise Integration & Modernization',
    shortTitle: 'Enterprise Integration & Modernization',
    tagline: 'Connect Systems. Simplify Operations..',
    headline: 'Enterprise Integration & Modernization',
    description:
      'Bring your technology ecosystem together through seamless integrations, data connectivity and application modernization.',
    route: '/services/enterprise-integration-modernization',
    capabilities: [
      {
        title: 'CRM & ERP Integrations',
        description: 'Connect CRM and ERP platforms to synchronize business data, streamline operations and improve cross-functional visibility.',
      },
      {
        title: 'Third-Party API Integrations',
        description: 'Connect external platforms and services through APIs to extend application capabilities and enable seamless data exchange.',
      },
      {
        title: 'Payment Gateway Integrations',
        description: 'Integrate payment gateways to simplify online transactions, support multiple payment methods and improve checkout experiences.',
      },
      {
        title: 'Cloud Application Integration',
        description: 'Connect cloud-based applications and services to enable coordinated workflows, consistent data exchange and connected operations.',
      },
      {
        title: 'Legacy System Modernization',
        description: 'Upgrade outdated technology systems to improve compatibility, operational efficiency and readiness for evolving business needs.',
      },
      {
        title: 'Data Migration & Synchronization',
        description: 'Migrate and synchronize business data across platforms while maintaining data integrity, consistency and accessibility.',
      },
      {
        title: 'Workflow Integration',
        description: 'Connect applications, departments and business processes to eliminate disconnected workflows and streamline operational activities.',
      },
      {
        title: 'Cloud Migration & Application Modernization',
        description: 'Migrate applications to cloud environments and modernize architectures for improved flexibility, performance and scalability.',
      },
    ],
    benefits: [
      {
        title: 'Elevated Customer Retention',
        description: 'Engage and retain users through frictionless on-device experiences, biometric security, and intelligent push notifications.',
      },
      {
        title: 'Uncompromised Native Speed',
        description: 'Sub-second touch responses and memory-efficient runtime architectures engineered for top app store ratings.',
      },
      {
        title: 'Enterprise-Grade Security',
        description: 'Encrypted on-device storage, biometric authentication, OWASP mobile compliance, and secure tokenized API communications.',
      },
      {
        title: 'Rapid Market Velocity',
        description: 'Modular architecture and automated CI/CD pipelines enabling rapid iteration and feature deployments.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Discovery & Product Architecture',
        description: 'Auditing platform constraints, user journeys, offline requirements, and technical backend integrations.',
      },
      {
        step: '02',
        title: 'Mobile UI/UX Prototyping',
        description: 'Interactive high-fidelity prototypes validated against platform-specific usability standards.',
      },
      {
        step: '03',
        title: 'Agile Mobile Development',
        description: 'Native or cross-platform coding with automated unit testing, secure API orchestration, and clean architecture.',
      },
      {
        step: '04',
        title: 'Store Submission & Launch',
        description: 'Thorough device-farm testing, security scans, store review compliance, and guided public rollout.',
      },
    ],
    faqs: [
      {
        question: 'Do you build native or cross-platform mobile apps?',
        answer: 'We build both depending on your strategic requirements. For peak graphics or deep hardware sensor access, we build native iOS (Swift) and Android (Kotlin). For multi-platform velocity and shared business logic, we leverage Flutter and React Native.',
      },
      {
        question: 'How do you handle App Store and Google Play submissions?',
        answer: 'Our team manages the entire submission lifecycle—from certificate provisioning and privacy disclosures to guideline compliance, review response handling, and post-launch store updates.',
      },
      {
        question: 'Can the app work offline and sync when reconnected?',
        answer: 'Yes. We architect offline-first mobile apps utilizing encrypted SQLite or Realm databases that synchronize automatically with cloud backends whenever network connectivity is re-established.',
      },
      {
        question: 'Who retains the intellectual property and source code?',
        answer: 'You retain 100% intellectual property ownership of all application source code, UI designs, and backend integrations upon milestone completion.',
      },
    ],
  },
  {
    id: 'digital-marketing',
    number: '04',
    title: 'Digital Growth & Marketing',
    shortTitle: 'Digital Growth & Marketing',
    tagline: 'Turn Digital Presence Into Business Growth.',
    headline: 'Digital Growth & Marketing',
    description:
      'Strengthen your digital visibility, improve customer engagement and make informed growth decisions through performance-focused digital strategies.',
    route: '/services/digital-growth-marketing',
    capabilities: [
      {
        title: 'Search Engine Optimization (SEO)',
        description: 'Improve organic search visibility, attract relevant website traffic and strengthen your digital presence across search engines.',
      },
      {
        title: 'Generative Engine Optimization (GEO)',
        description: 'Optimize digital content for AI-powered search platforms to improve brand visibility across generative search experiences.',
      },
      {
        title: 'Performance Marketing',
        description: 'Drive measurable growth through targeted digital campaigns, audience optimization and continuous advertising performance improvements.',
      },
      {
        title: 'Digital Analytics & Reporting',
        description: 'Track digital performance, analyze audience behavior and generate actionable insights through structured analytics and reporting.',
      },
    ],
    benefits: [
      {
        title: 'Predictable Pipeline Growth',
        description: 'Transform organic search and precision paid channels into dependable sources of qualified inbound opportunities.',
      },
      {
        title: 'Elevated Industry Authority',
        description: 'Be seen as the benchmark standard in your domain through authoritative content and premium brand placement.',
      },
      {
        title: 'Transparent ROI Tracking',
        description: 'Clear reporting dashboards stripped of vanity metrics, focused exclusively on customer acquisition cost and lifetime value.',
      },
      {
        title: 'Multi-Channel Synergy',
        description: 'Cohesive narrative messaging across search, paid media, and social channels amplifying brand trust at every touchpoint.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Market & Competitor Audit',
        description: 'Analyzing search intent, competitive positioning, audience demographics, and unexploited market opportunities.',
      },
      {
        step: '02',
        title: 'Strategic Roadmap Creation',
        description: 'Formulating content blueprints, SEO technical remediation plans, and targeted paid acquisition frameworks.',
      },
      {
        step: '03',
        title: 'Execution & Distribution',
        description: 'Deploying high-impact content, running targeted ad sets, and engineering technical site authority.',
      },
      {
        step: '04',
        title: 'Measurement & Optimisation',
        description: 'Continuous analysis of attribution data, CRO iterations, and systematic scaling of winning channels.',
      },
    ],
    faqs: [
      {
        question: 'How quickly can we expect to see results from SEO?',
        answer: 'While technical fixes and quick-win keyword targets often generate traction within 4 to 8 weeks, significant compound organic growth typically solidifies over a 3 to 6-month timeframe.',
      },
      {
        question: 'Do you manage ad spend directly?',
        answer: 'Yes, we manage performance advertising campaigns across Google Ads, LinkedIn Ads, and Meta, ensuring continuous budget optimization and conversion tracking.',
      },
      {
        question: 'How do you measure marketing success?',
        answer: 'We evaluate success based on qualified leads, cost-per-acquisition (CPA), conversion rates, and pipeline revenue contribution rather than vanity impressions.',
      },
      {
        question: 'Can you work alongside our internal marketing team?',
        answer: 'Absolutely. We frequently collaborate with internal marketing directors, providing specialized technical SEO, CRO audits, and campaign scaling expertise.',
      },
    ],
  },
  {
    id: 'merchant-account-management',
    number: '05',
    title: 'Merchant Account Management',
    shortTitle: 'Merchant Operations',
    tagline: 'Merchant Account Creation & Product Catalog Operations.',
    headline: 'End-to-End Merchant Onboarding, Account Setup & Product Catalog Management.',
    description:
      'We manage merchant account onboarding, account setup and product catalogues, from verification and product listings to inventory updates and payment operations.',
    route: '/services/merchant-account-management',
    capabilities: [
      {
        title: 'Merchant Account Creation & Onboarding',
        description: 'Complete setup and verification of merchant portals across leading international acquiring and commerce platforms.',
      },
      {
        title: 'Product Catalog & Listing Architecture',
        description: 'Professional product data ingestion, high-resolution media structuring, SKU classification, and SEO-optimized title formatting.',
      },
      {
        title: 'Documentation & KYC Compliance Advisory',
        description: 'Advising on compliance dossiers, identity verification, anti-fraud guidelines, and banking underwriting requirements.',
      },
      {
        title: 'Ongoing Merchant Store Administration',
        description: 'Daily operational maintenance, dispute mitigation, fee reconciliation, and product catalog promotions management.',
      },
    ],
    benefits: [
      {
        title: 'Frictionless Account Launch',
        description: 'Bypass technical and administrative roadblocks with turnkey merchant account registration and rapid verification.',
      },
      {
        title: 'Optimized Product Discovery',
        description: 'Structured product listings with rich metadata, high search visibility, and conversion-focused product descriptions.',
      },
      {
        title: 'Eliminated Operational Bottlenecks',
        description: 'Free your executive team from daily catalog updates, inventory reconciliations, and underwriting paperwork.',
      },
      {
        title: 'Global Multi-Currency Readiness',
        description: 'Accept payments internationally with configured localized checkout currencies and streamlined settlement paths.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Account Creation & Verification',
        description: 'Submitting corporate registration, underwriting dossiers, and verifying merchant business portals.',
      },
      {
        step: '02',
        title: 'Store & Gateway Configuration',
        description: 'Configuring payment gateways, currencies, shipping policies, and dispute handling workflows.',
      },
      {
        step: '03',
        title: 'Product Ingestion & Catalog Setup',
        description: 'Formatting SKUs, uploading assets, writing optimized descriptions, and configuring inventory sync.',
      },
      {
        step: '04',
        title: 'Live Launch & Daily Management',
        description: 'Monitoring live transactions, updating stock listings, managing catalog additions, and optimizing operations.',
      },
    ],
    faqs: [
      {
        question: 'Do you manage product listings across platforms like Shopify, Amazon, and Stripe?',
        answer: 'Yes. We handle merchant account creation, verification, and product catalog management across Shopify, Stripe, Amazon, WooCommerce, and custom headless enterprise commerce architectures.',
      },
      {
        question: 'Are you a bank or payment processor?',
        answer: 'No. Grace Technologies is a business and technology consultancy providing merchant account setup, product catalog listing management, and operational advisory. We are neither a bank, financial institution, nor payment processor.',
      },
      {
        question: 'How do you handle bulk product imports and SKU updates?',
        answer: 'We deploy automated data transformation pipelines and headless APIs to ingest thousands of SKUs, format specifications, and maintain real-time inventory synchronization.',
      },
      {
        question: 'Do you help with ongoing store operations after account setup?',
        answer: 'Yes. We offer continuous merchant management retainers that cover new product launches, catalog revisions, transaction reconciliations, and ongoing provider liaison.',
      },
    ],
  }
];

export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    title: 'Professional Services',
    description: 'Bespoke web architectures, automated client onboarding workflows, and authority-building digital strategies for consultancies and legal firms.',
    stats: 'Authority & Scale',
  },
  {
    title: 'Retail and E-commerce',
    description: 'High-speed headless commerce platforms, seamless merchant payment coordination, and multi-channel acquisition campaigns.',
    stats: 'Frictionless Sales',
  },
  {
    title: 'Healthcare & Life Sciences',
    description: 'Secure, privacy-conscious digital interfaces, intelligent scheduling automation, and accessible patient information portals.',
    stats: 'Security & Trust',
  },
  {
    title: 'Financial & Business Services',
    description: 'Institutional-grade interfaces, merchant account operational support, and rigorous data protection compliance.',
    stats: 'Operational Rigor',
  },
  {
    title: 'Education & EdTech',
    description: 'Dynamic learning platforms, administrative workflow automation, and student acquisition marketing funnels.',
    stats: 'Engaging Reach',
  },
  {
    title: 'Small and Medium Enterprises',
    description: 'End-to-end digital transformation enabling ambitious mid-market enterprises to outmanoeuvre larger incumbents.',
    stats: 'High Impact Growth',
  },
];

export const HOW_WE_WORK_STEPS: StepItem[] = [
  {
    number: '01',
    title: 'Understand',
    description: 'We learn about your business, objectives, existing systems and operational challenges.',
  },
  {
    number: '02',
    title: 'Analyze & Map the Solution',
    description: 'We identify gaps, opportunities and areas where technology can create meaningful improvements. We define the right approach, technology architecture, scope and implementation roadmap.',
  },
  {
    number: '03',
    title: 'Build & Integrate',
    description: 'We develop, implement and connect solutions aligned with your requirements.',
  },
  {
    number: '04',
    title: 'Optimize & Evolve',
    description: 'We support continuous improvement, application enhancement and evolving business needs.',
  },

];
