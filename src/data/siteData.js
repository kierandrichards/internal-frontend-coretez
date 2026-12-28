export const BRAND = {
  name: 'Coretez',
  domain: 'coretez.io',
  email: 'info@coretez.io',
  slogan: 'Boutique attention. Enterprise-grade engineering.',
  logoUrl: 'https://coreteziositestore.blob.core.windows.net/site-data/coretez.io/staticlogos/Coretezwithgraphicnobackground.png',
  githubUrl: 'https://github.com/coretez-io',
  linkedinUrl: 'https://www.linkedin.com/company/coretez',
  ctaPrimary: 'Book Free 1-Hr Review',
  ctaHero: 'Book Free 1-Hr Intro & Cloud Review',
  heroSubcopy:
    'Book a free 1-hour introductory consultancy session and cloud spend or optimisation review. No sales pressure just practical architectural guidance tailored to your goals.',
};

export const PROOF_METRICS = [
  {
    value: '32%',
    label: 'Cloud Spend Reduction',
    detail: 'Achieved via FinOps rightsizing & governance',
    color: 'text-[#2563EB]',
  },
  {
    value: '70%',
    label: 'AI Spend Saved via Local Models',
    detail: 'Replacing high-volume API calls with local LLMs',
    color: 'text-[#2563EB]',
  },
  {
    value: '100%',
    label: 'Unstructured Data to Structured AI Enabled',
    detail: 'Converted unstructured data from multiple sources to structured formats for AI processing & analytics',
    color: 'text-[#2563EB]',
  },

  {
    value: '82%',
    label: 'Reduction in Software Spend',
    detail: 'Achieved through Open Source implementation or in house development',
    color: 'text-[#00B8D4]',
  },
];

export const SERVICES = [
  {
    slug: 'cloud-platform-engineering',
    number: '01',
    title: 'Cloud & Platform Engineering',
    shortTitle: 'Cloud & Platform',
    tagline: 'Azure Landing Zones, Kubernetes & Infrastructure as Code',
    summary:
      'Resilient, secure cloud architectures built with Terraform, Bicep, and Kubernetes designed for least-privilege governance and long-term operational simplicity.',
    icon: 'Cloud',
    deliverables: [
      'Azure & AWS Landing Zone architecture and Azure Policy governance',
      'Private-to-Public cloud migrations',
      'Monolith-to-Microservices (AKS / EKS) containerisation & CI/CD automation',
      'Microsoft Entra ID identity hardening, RBAC & network isolation',
    ],
    outcomes: [
      'Production-ready repeatable Infrastructure as Code',
      'High-Availability topology with automated DR playbooks',
      'Clear HLD/LLD architecture documentation your team can own',
      'Increased Development Velocity and Team Autonomy'
    ],
  },
  {
    slug: 'finops-cloud-optimisation',
    number: '02',
    title: 'FinOps & Cloud Spend Optimisation',
    shortTitle: 'FinOps & Spend',
    tagline: 'Multi-Tenant Cost Visibility & Immediate Spend Reduction',
    summary:
      'Turn unpredictable cloud bills into disciplined, transparent budgets through workload rightsizing, automated shutdown schedules, and multi-tenant FinOps dashboards.',
    icon: 'TrendingDown',
    deliverables: [
      'Comprehensive cloud spend & architecture optimisation audit',
      'Multi-tenant, Multi SubscriptionFinOps PowerBI & Azure Cost Management dashboards',
      'Automated non-production scaling, reserved instance & tag governance',
      'Ongoing cost anomaly alerting and unit-economics tracking',
    ],
    outcomes: [
      'Proven immediate reductions in recurring cloud spend',
      'Executive visibility across departments, tenants, and environments',
      'Self-enforcing budget guardrails baked into CI/CD pipelines',
      'Actionable report insights for continuous cloud cost optimisation'
    ],
  },
  {
    slug: 'data-engineering-analytics',
    number: '03',
    title: 'Data Engineering & Business Analytics',
    shortTitle: 'Data & Analytics',
    tagline: 'Databricks & Microsoft Fabric Lakehouses | Power BI Insights',
    summary:
      'Unify fragmented operational data into governed medallion Data Lakehouse platforms using Databricks and Microsoft Fabric together for Power BI analytics and compliant public-sector reporting, with streamhouse architecture for real-time AI and operational decisions.',
    icon: 'Database',
    deliverables: [
      'Medallion Data Lakehouse architecture (Bronze/Silver/Gold) using Databricks and Microsoft Fabric together',
      'Automated ingestion pipelines, data quality checks & lineage governance',
      'Streamhouse setup with Databricks and Microsoft Fabric for continuous data capture, transformation, governance and serving to AI agents',
      'Microsoft Fabric & PowerBI executive analytics suites',
      'Secure data submission portals with Entra ID Single Sign-On',
    ],
    outcomes: [
      'Single source of truth replacing manual spreadsheet workflows',
      'Strict tenant isolation and GDPR/public-sector compliance',
      'Self-service reporting built for non-technical stakeholders',
      'Automated data pipelines for ETL and analytics workflows',
      'Fresh, governed data for AI agents and operational decisions without waiting for scheduled batches',
    ],
  },
  {
    slug: 'ai-adoption-integration',
    number: '04',
    title: 'Applied AI, Adoption & Integration',
    shortTitle: 'AI Integration',
    tagline: 'Practical Cloud AI & Cost-Efficient Local Hardware Models',
    summary:
      'Process-aligned AI engineering that balances capability, data privacy, and costwhether deploying cloud foundation models or self-hosted local LLMs.',
    icon: 'Cpu',
    deliverables: [
      'AI readiness assessment & high-ROI workflow scoping',
      'Hybrid cloud vs. local open-weight LLM deployment architecture',
      'Document processing pipelines, internal search & chatbot optimisation',
      'Prompt engineering, evaluation harnesses & data privacy guardrails',
    ],
    outcomes: [
      'Up to 70% reduction in recurring AI inference costs via local models or Azure AI Foundry',
      'Full data sovereignty for regulated legal and public-sector workloads',
      'Measurable accuracy and latency improvements on production assistants',
    ],
  },
  {
    slug: 'custom-software-modernisation',
    number: '05',
    title: 'Custom Software & Modernisation',
    shortTitle: 'Custom Dev',
    tagline: 'Bespoke Web Platforms, APIs & Legacy Modernisation',
    summary:
      'Tailor-made internal platforms, React web portals, and C# / Python microservices engineered cleanly around your exact workflows and hosted securely in the cloud.',
    icon: 'Code2',
    deliverables: [
      'Full-stack React, TypeScript, C# (.NET) and Python application delivery',
      'Legacy system refactoring into modular APIs and serverless functions',
      'Bespoke corporate websites, domain handling and high-availability cloud hosting via Azure Cloud & Google Cloud',
      'Automated testing suites, security scanning & DevOps pipelines',
    ],
    outcomes: [
      'Software built to fit your processes not rigid off the shelf workarounds',
      'Clean, maintainable codebases delivered with zero vendor lock-in',
      'Rapid iterative releases visible every week on your Kanban board during the development cycle',
      'Full transparency and collaboration throughout the project lifecycle',
    ],
  },
  {
    slug: 'virtual-cto-embedded-teams',
    number: '06',
    title: 'Virtual CTO, Advisory & Technical Secondment',
    shortTitle: 'Advisory & Teams',
    tagline: 'Fractional Leadership, Embedded Architecture & Team Handover',
    summary:
      'Hands-on principal engineering leadership embedded alongside your organisation guiding strategy, bridging technical capability gaps, and upskilling your permanent team.',
    icon: 'Users',
    deliverables: [
      'Fractional CTO & Principal Cloud Architect strategic advisory',
      'Embedded technical role secondment for critical delivery programmes',
      'Technical interview support & capability assessments',
      'Confident, self-sufficient internal technical team review and management',
      'Supplier management and Tender Process oversight',
    ],
    outcomes: [
      'Senior architectural rigour without the overhead of a large agency',
      'Continuity from board-level roadmap to internal and 3rd party teams',
      'Confident 3rd Party Supplier engagement',
      'Effective handover and upskilling of internal teams',
      'Detailed documentation for all technical and operational processes',
      'Tailored architectural guidance for your specific technical landscape'
    ],
  },
];

export const SOLUTIONS = [
  {
    slug: 'public-sector',
    title: 'Public Sector',
    badge: 'PUBLIC SECTOR',
    headline: 'Compliant, Cost-Disciplined Platforms for Councils & Shared Services',
    summary:
      'Helping UK public-sector organisations modernise legacy infrastructure, unify departmental data in Databricks and Microsoft Fabric, and achieve strict multi-tenant FinOps control.',
    highlights: [
      'Centralised Databricks DataLake platforms with strict tenant isolation',
      'Local council data submission portals & with Entra ID SSO & Automated ETL',
      'Multi-tenant FinOps dashboards delivering 12%+ immediate spend reductions',
      'Full alignment with UK public-sector governance, security, and accessibility',
    ],
    metrics: [
      { value: '12%', label: 'Public Cloud Spend Cut' },
      { value: '100%', label: 'Tenant Data Isolation' },
      { value: 'Zero', label: 'Vendor Lock-In' },
    ],
  },
  {
    slug: 'legal-tech',
    title: 'Legal-Tech',
    badge: 'LEGAL-TECH',
    headline: 'High-Availability SaaS Modernisation & Sovereign AI for Legal Platforms',
    summary:
      'Deep experience leading enterprise legal software transformations migrating SaaS hosted case management software to public cloud, Kubernetes, utilising cost-effective AI models.',
    highlights: [
      'Private datacentre to Microsoft Azure cloud migrations',
      'Monolithic legal SaaS re-platforming to containerised Kubernetes microservices',
      '70% AI spend reduction via foundry based models',
      '32% overall cloud spend reduction through FinOps engineering',
    ],
    metrics: [
      { value: '32%', label: 'Cloud Spend Saved' },
      { value: '70%', label: 'AI Spend Cut' },
      { value: '99.99%', label: 'Platform Uptime' },
    ],
  },
  {
    slug: 'saas-scaleups',
    title: 'Private Sector',
    badge: 'PRIVATE SECTOR',
    headline: 'Enterprise-Grade Foundations Without Slowing Product Velocity',
    summary:
      'Giving growing businesses the cloud architecture, FinOps guardrails, and fractional technical leadership needed to pass enterprise procurement with confidence.',
    highlights: [
      'Scalable multi-tenant Azure landing zones built in Terraform',
      'CI/CD pipeline modernisation via GitHub or Azure DevOps with automated security compliance checks',
      'Fractional CTO & Principal Architect guidance for key scaling milestones',
      'Structured runbooks and team handover as your engineering headcount grows',
    ],
    metrics: [
      { value: '2-Wk', label: 'Kanban Delivery Cadence' },
      { value: '100%', label: 'IaC Automated' },
      { value: '1-Hr', label: 'Free Cloud Review' },
    ],
  },
];

export const PROCESS_STAGES = [
  {
    step: '01',
    title: 'Idea',
    subtitle: 'Discovery & Free 1-Hr Cloud Review',
    items: [
      'Free 1-hour introductory consultancy & cloud spend review',
      'Bottleneck audit & stakeholder alignment',
      'Prioritised Kanban backlog & clear commercial scope',
    ],
    featured: false,
  },
  {
    step: '02',
    title: 'Design',
    subtitle: 'Architecture & Governance',
    items: [
      'Target-state High-Level & Low-Level Design (HLD/LLD)',
      'Architecture Decision Records (ADRs) & FinOps modelling',
      'Least-privilege security & compliance sign-off',
    ],
    featured: false,
  },
  {
    step: '03',
    title: 'Delivery',
    subtitle: 'Transparent Kanban/Sprint led Engineering',
    items: [
      'Continuous 2-week Kanban sprints with live board visibility',
      'Infrastructure as Code, CI/CD & automated testing',
      'Weekly demos, FinOps tracking & rapid feedback loops',
    ],
    featured: true,
  },
  {
    step: '04',
    title: 'Continual Support',
    subtitle: 'Enablement & Handover',
    items: [
      'Comprehensive operational runbooks & troubleshooting guides',
      'Hands-on technical team training workshops',
      'Optional retained advisory & continuous optimisation',
    ],
    featured: false,
  },
];

export const CASE_STUDIES = [
  {
    slug: 'legal-saas-cloud-ai-modernisation',
    solutionSlugs: ['legal-tech'],
    sector: 'PRIVATE SECTOR • LEGAL-TECH',
    sectorColor: 'cyan',
    title: 'Legal Case Management SaaS Cloud & AI Modernisation',
    metrics: [
      { value: '32%', label: 'Cloud Spend Cut' },
      { value: '70%', label: 'AI Spend Saved' },
      { value: '100%', label: 'Kubernetes Migration' },
    ],
    useCase:
      'A UK legal case management SaaS platform serving mid-to-enterprise law firms required modern cloud scalability, predictable operating costs, and sovereign AI document workflows.',
    challenge:
      'Legacy on-premises and private-cloud infrastructure created deployment bottlenecks and escalating hosting bills, while third-party LLM API costs were growing rapidly with adoption.',
    solution:
      'Architected and migrated from a legacy monolithic application to a modern Microservices driven architecture for software using Azure Kubernetes service, while also leveraging PaaS, Serverless resources in the cloud for the rest of the hosting architecure, and applied FinOps rightsizing to cut cloud spend by 32%, and deployed local open weight AI models slashing AI inference spend by 70%.',
    technologies: ['Microsoft Azure', 'Kubernetes (AKS)', 'Terraform', 'Local LLMs', 'FinOps', 'CI/CD', 'Serverless', 'Infrastructure as Code'],
  },
  {
    slug: 'legal-tech-it-service-transformation',
    solutionSlugs: ['legal-tech'],
    sector: 'PRIVATE SECTOR • LEGAL-TECH',
    sectorColor: 'cyan',
    title: 'Legal Firm Internal IT Service & Team Transformation',
    metrics: [
      { value: 'Hybrid', label: 'Remote & On-Site Service Team' },
      { value: 'People', label: 'Recruitment & Role Realignment' },
      { value: 'ITIL', label: 'ITSM-Aligned Service Management' },
    ],
    useCase:
      'A Law Firm needed to establish a structured IT services function aligned with modern legal technology practices and the operating model of a contemporary technology department.',
    challenge:
      'The organisation needed clear service ownership, the right mix of skills, and consistent ways of working across remote and on-site staff. Existing roles required reassessment, with recruitment and redeployment needed to support a cohesive service management model.',
    solution:
      'Established a structured, seconded IT services team combining remote and on-site staff, including service managers with defined responsibilities. Led recruitment and the reassignment and upskilling of existing individuals to align roles with business and service needs. Implemented a new ITSM platform to underpin ITIL-aligned service management across incident, request, problem, change, knowledge, asset and configuration management, supported by service-level reporting and continual improvement.',
    technologies: ['ITSM', 'ITIL Service Management', 'Technical Secondment', 'Hybrid Service Delivery', 'Recruitment & Role Realignment', 'Service Management'],
  },
  {
    slug: 'public-sector-databricks-finops',
    solutionSlugs: ['public-sector'],
    sector: 'PUBLIC SECTOR • DATA & FINOPS',
    sectorColor: 'blue',
    title: 'Centralised Databricks DataLake & Multi-Tenant FinOps',
    metrics: [
      { value: 'Centralised', label: 'Databricks Lakehouse' },
      { value: 'Multi-Tenant', label: 'FinOps Dashboard' },
      { value: '12%', label: 'Cloud Spend Cut' },
    ],
    useCase:
      'A UK public-sector shared services organisation needed to consolidate siloed departmental datasets and establish transparent cloud cost attribution across multiple council tenants.',
    challenge:
      'Disparate reporting pipelines slowed statutory submissions, while shared Azure subscriptions lacked clear tenant-level cost visibility or automated budget guardrails.',
    solution:
      'Designed and delivered a governed medallion Data Lakehouse using Databricks and Microsoft Fabric together, paired with a multi-tenant FinOps Power BI dashboard and Azure Policy controls delivering an immediate 12% cloud spend reduction.',
    technologies: ['Azure Databricks', 'Microsoft Fabric', 'PowerBI', 'Azure Policy', 'Entra ID', 'Bicep'],
  },
  {
    slug: 'adult-social-care-submission-portal',
    solutionSlugs: ['public-sector'],
    sector: 'PUBLIC SECTOR • CUSTOM SOFTWARE',
    sectorColor: 'blue',
    title: 'Secure Data Platform Ingestion Portal',
    metrics: [
      { value: 'Entra ID', label: 'Single Sign-On' },
      { value: 'Automated', label: 'Data Lake Routing' },
      { value: 'Zero', label: 'Manual Handling' },
    ],
    useCase:
      'Local councils required a simple, auditable way to submit quarterly unstructured datasets directly into segregated cloud storage for downstream analytics.',
    challenge:
      'Manual email and SFTP file exchanges created data validation errors, governance risks, and administrative delays for council teams.',
    solution:
      'Engineered a clean React web portal backed by C# Azure Functions and Microsoft Entra ID SSO, validating CSV schemas on upload and routing submissions directly into isolated Azure Data Lake containers.',
    technologies: ['React', 'C# Azure Functions', 'Azure Data Lake', 'Entra ID SSO', 'Azure Static Web Apps'],
  },
  {
    slug: 'nhs-legacy-dotnet-data-warehouse-azure-modernisation',
    solutionSlugs: ['public-sector'],
    sector: 'PUBLIC SECTOR • HEALTHCARE & CLOUD MODERNISATION',
    sectorColor: 'blue',
    title: 'NHS Legacy .NET & Data Warehouse Modernisation',
    metrics: [
      { value: 'VM to PaaS', label: 'Application Re-Architecture' },
      { value: 'Azure SQL', label: 'Data Warehouse Migration' },
      { value: 'Fabric', label: 'Internal & External Power BI' },
    ],
    useCase:
      'A public-sector healthcare organisation needed to migrate legacy .NET applications and ageing on-premises SQL data warehouses from central NHS environments into a modern, secure Azure environment, supporting both internal teams and external reporting users.',
    challenge:
      'VM-hosted IIS applications and dated SQL warehouse infrastructure created operational overhead and constrained modernisation. ETL processes relied on manual work by the in-house data team, while application and database releases needed a faster, repeatable deployment process. The migration required a complete service re-architecture while maintaining application functionality, data integrity, and controlled access to reporting.',
    solution:
      'Re-architected the legacy VM-based estate onto Azure PaaS, migrating IIS-hosted .NET applications to Azure App Service and the on-premises SQL data warehouse to an Azure SQL-based platform. Created CI/CD pipelines for rapid, repeatable deployment of database solutions and GitHub Actions workflows to build and deploy .NET applications to App Service. Implemented Azure Data Factory pipelines to automate ETL previously performed manually by the in-house data team. Integrated Microsoft Fabric with internal and external Power BI workspaces to support governed reporting and analytics in the new secure environment.',
    technologies: ['.NET', 'IIS', 'Azure App Service', 'Azure SQL', 'Azure Data Factory', 'ETL Automation', 'Microsoft Fabric', 'Power BI', 'GitHub Actions', 'CI/CD'],
  },
  {
    slug: 'private-sector-entra-global-secure-access',
    solutionSlugs: ['saas-scaleups'],
    sector: 'PRIVATE SECTOR • IDENTITY & SECURITY',
    sectorColor: 'cyan',
    title: 'Microsoft Entra Global Secure Access (GSA) Rollout',
    metrics: [
      { value: 'Zero Trust', label: 'Identity-Centric Access' },
      { value: 'Per-App', label: 'Private Application Access' },
      { value: 'Unified', label: 'Access Policy & Visibility' },
    ],
    useCase:
      'A private-sector business needed secure, consistent access to Microsoft 365, internet services, and private business applications for staff working across offices and remote locations.',
    challenge:
      'Traditional VPN connectivity and fragmented network controls made it difficult to apply consistent identity and device-based policies, limit access to individual applications, and maintain visibility across a distributed workforce.',
    solution:
      'Designed a phased Microsoft Entra Global Secure Access rollout covering Internet Access and Private Access, with private network connectors, client deployment, and application-specific access policies. Integrated Conditional Access and multifactor authentication, validated pilot access, and provided operational runbooks and team handover.',
    technologies: ['Microsoft Entra ID', 'Global Secure Access', 'Entra Internet Access', 'Entra Private Access', 'Conditional Access', 'MFA'],
  },
  {
    slug: 'private-sector-azure-devops-gitops-release-transformation',
    solutionSlugs: ['saas-scaleups'],
    sector: 'PRIVATE SECTOR • DEVOPS & RELEASE GOVERNANCE',
    sectorColor: 'blue',
    title: 'Azure DevOps GitOps & Release Management Transformation',
    metrics: [
      { value: '4', label: 'Dev, UAT, Limited Availability & Prod Environments' },
      { value: 'CI/CD', label: 'Controlled Build & Release Pipelines' },
      { value: 'Jira', label: 'Logged Changes & Approval Traceability' },
    ],
    useCase:
      'A private-sector software development team needed to introduce a structured delivery model for a monolithic application, replacing direct commits to main and deployments straight into production with controlled, auditable releases.',
    challenge:
      'A single-branch workflow and direct production deployments left limited opportunity for peer review, user acceptance testing, or staged release validation. Dedicated environments and a consistent approval process were needed to separate development activity from production changes.',
    solution:
      'Implemented a GitOps-oriented delivery structure in Azure DevOps with protected environment branches and pull-request reviews for controlled promotion between stages. Created CI/CD pipelines and provisioned separate development, UAT, limited-availability, and production infrastructure and environments. Established a staged release process with changes, pull requests, and release approvals logged and tracked through Jira, providing clear traceability from development work to production deployment.',
    technologies: ['Azure DevOps', 'Azure Repos', 'Azure Pipelines', 'GitOps', 'CI/CD', 'Pull Requests', 'Jira', 'Environment Provisioning'],
  },
  {
    slug: 'private-local-llm-engineering-stack',
    solutionSlugs: ['saas-scaleups'],
    sector: 'PRIVATE SECTOR • AI ENGINEERING',
    sectorColor: 'blue',
    title: 'Private Local LLM Engineering Stack (Edge AI)',
    metrics: [
      { value: '85%', label: 'API Spend Eliminated' },
      { value: 'Zero', label: 'External Code Leakage' },
      { value: 'Local', label: 'IDE Agent Integration' },
    ],
    useCase:
      'A software delivery team needed to scale AI-assisted coding, refactoring, and test generation across developers without incurring escalating per-seat SaaS licences or variable API-token costs.',
    challenge:
      'Commercial cloud coding assistants created unpredictable monthly spend and introduced intellectual-property and governance risks by transmitting source code to external third-party endpoints.',
    solution:
      'Architected and deployed a standardised local inference workflow using Ollama, open-weight coding models, and VS Code extensions or IDE agents on existing developer hardware, enabling private AI-assisted development with zero ongoing API fees.',
    technologies: ['Ollama', 'Open-Weight LLMs', 'VS Code', 'Cline', 'Continue', 'Local Inference'],
  },
];

export const INSIGHTS_ARTICLES = [
  {
    category: 'FINOPS',
    readTime: '6 min read',
    date: 'November 2026',
    title: 'How to Cut Azure Spend by 30% Without Slowing Engineering Velocity',
    excerpt:
      'A practical breakdown of rightsizing, non-prod auto-shutdown schedules, and tag-enforced Azure Policies that pay for themselves in the first 30 days.',
  },
  {
    category: 'AI ARCHITECTURE',
    readTime: '8 min read',
    date: 'October 2026',
    title: 'Cloud APIs vs. Local Hardware Models: Cutting AI Inference Spend by 70%',
    excerpt:
      'When to route sensitive legal or public-sector workloads to self-hosted open-weight models and how to benchmark accuracy before switching.',
  },
  {
    category: 'DATA ENGINEERING',
    readTime: '7 min read',
    date: 'September 2026',
    title: 'Designing Multi-Tenant Medallion Lakehouses with Databricks & Microsoft Fabric for the Public Sector',
    excerpt:
      'Patterns for combining Databricks and Microsoft Fabric, strict tenant isolation, Entra ID RBAC, and clean Power BI semantic layers without creating maintenance sprawl.',
  },
];

export const INSIGHTS_RESOURCES = [
  {
    type: 'CHECKLIST • PDF',
    title: 'The 1-Hour Cloud Spend & FinOps Readiness Checklist',
    description:
      'The exact 18-point diagnostic framework we use during our free 1-hour cloud optimisation reviews to spot quick wins.',
  },
  {
    type: 'TEMPLATE • ARCHITECTURE',
    title: 'Coretez Architecture Decision Record (ADR) & HLD Starter Guide',
    description:
      'How to document cloud and data decisions clearly so internal teams can operate platforms independently after handover.',
  },
  {
    type: 'WHITEPAPER • AI',
    title: 'Sovereign AI Adoption Playbook for Regulated UK Organisations',
    description:
      'Balancing data residency, prompt governance, and local vs. cloud inference economics for legal and public-sector teams.',
  },
];

export const OPEN_SOURCE_REPOS = [
  {
    name: 'coretez-azure-landing-zone-bicep',
    language: 'Bicep / Terraform',
    description:
      'Opinionated, least-privilege Azure Landing Zone starter modules with built-in Azure Policy FinOps tagging and network isolation.',
    stars: 'IaC Starter',
  },
  {
    name: 'coretez-finops-cost-toolkit',
    language: 'Python / PowerBI',
    description:
      'Automated multi-tenant Azure Cost Management export scripts and anomaly detection alerts for shared services teams.',
    stars: 'FinOps Tooling',
  },
  {
    name: 'coretez-local-llm-benchmark',
    language: 'Python',
    description:
      'Evaluation harness for comparing local open-weight models against commercial cloud LLM APIs on latency, cost, and accuracy.',
    stars: 'AI Engineering',
  },
];
