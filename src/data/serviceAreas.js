// Subservices are keyed by their parent SERVICES slug to keep routes and menus consistent.
export const SERVICE_AREAS = {
  'cloud-platform-engineering': [
    {
      slug: 'cloud-migration', title: 'Cloud Migration',
      intro: 'Move workloads with a clear plan, practical engineering support and an environment your team can confidently operate. We work alongside you from discovery and architecture through migration and handover.',
      sections: [
        { title: 'On-premises to cloud migration', description: 'We help you assess existing infrastructure and move suitable applications and data into a secure cloud environment.', items: ['Discover workloads, dependencies and migration readiness; prioritise a practical migration roadmap.', 'Design landing zones, identity, network connectivity, backup and recovery around your requirements.', 'Plan and execute workload and data migrations, with testing, cutover and rollback plans.', 'Review scalability, resource utilisation and cloud costs, and prepare the platform for future analytics and AI needs.'] },
        { title: 'Cloud-to-cloud migration', description: 'Whether you are consolidating platforms or changing providers, we help you evaluate trade-offs and plan the move.', items: ['Assess applications, data, managed services and provider dependencies before selecting a target.', 'Compare security, compliance, performance, cost and portability requirements.', 'Design and migrate workloads and data between cloud platforms, including cloud-native services where appropriate.', 'Plan testing, cutover and rollback to manage downtime and migration costs.'] },
        { title: 'A practical route to delivery', description: 'We can advise your team, embed alongside it or support end-to-end implementation.', items: ['Document target architecture, migration waves and ownership.', 'Use infrastructure as code and deployment pipelines where appropriate.', 'Provide operational runbooks, knowledge transfer and post-migration optimisation.'] },
      ],
    },
    {
      slug: 'cloud-platform-and-landing-zones', title: 'Cloud Platforms & Landing Zones',
      intro: 'Build a secure, repeatable cloud foundation that supports delivery without losing sight of governance or operational ownership.',
      sections: [
        { title: 'Foundation design', description: 'We assess your organisation and design the platform around its workloads, people and obligations.', items: ['Structure subscriptions, environments, networking and identity.', 'Define access controls, policy guardrails, logging and security baselines.', 'Plan connectivity, resilience, backup and recovery.'] },
        { title: 'Engineering and handover', description: 'Our consultants can implement the foundation alongside your engineers.', items: ['Build repeatable infrastructure using Terraform or Bicep.', 'Establish deployment workflows and document architectural decisions.', 'Provide runbooks, training and a prioritised improvement roadmap.'] },
      ],
    },
  ],
  'finops-cloud-optimisation': [
    {
      slug: 'cloud-cost-review', title: 'Cloud Cost Review',
      intro: 'Understand where your cloud budget goes and identify practical opportunities to reduce waste without compromising the services your organisation relies on.',
      sections: [
        { title: 'Understand your cloud spend', description: 'We review cost data alongside the architecture and operating context behind it.', items: ['Analyse spend by service, subscription, environment or team where data is available.', 'Identify idle resources, sizing opportunities and non-production scheduling candidates.', 'Review commitments, storage tiers and usage patterns against actual needs.'] },
        { title: 'Prioritise and implement', description: 'We turn findings into an actionable plan and can support implementation with your team.', items: ['Estimate potential savings and consider performance and resilience trade-offs.', 'Agree owners, priorities and measures for recommended changes.', 'Document decisions and establish a recurring review process.'] },
      ],
    },
    {
      slug: 'finops-governance-and-reporting', title: 'FinOps Governance & Reporting',
      intro: 'Create shared accountability for cloud costs with reporting and controls that fit your business.',
      sections: [
        { title: 'Visibility and accountability', description: 'We help teams understand who uses cloud services and why.', items: ['Review tagging, allocation and organisational reporting requirements.', 'Build cost views and dashboards for technical teams and stakeholders.', 'Define budgets, ownership and escalation for unexpected spend.'] },
        { title: 'Sustainable cost practices', description: 'Embed cost awareness into day-to-day engineering and planning.', items: ['Introduce appropriate alerts and governance policies.', 'Incorporate cost considerations into architecture and delivery reviews.', 'Provide documentation and enablement so teams can maintain the approach.'] },
      ],
    },
  ],
  'data-engineering-analytics': [
    {
      slug: 'power-bi-business-analytics', title: 'Power BI Business Analytics',
      intro: 'Turn fragmented information into useful, governed reporting. We work with stakeholders and data teams to design analytics that support real decisions.',
      sections: [
        { title: 'Understand and model your data', description: 'We start with the questions your teams need to answer, then review the data available.', items: ['Identify reporting requirements, source systems and data ownership.', 'Design reusable semantic models and data transformations.', 'Assess data quality, refresh needs and appropriate access controls.'] },
        { title: 'Dashboards and self-service reporting', description: 'We design Power BI reporting for the people who will use and maintain it.', items: ['Develop interactive dashboards and reports for operational and leadership teams.', 'Configure workspaces, sharing and row-level security where appropriate.', 'Support integration with Microsoft Fabric, Azure data platforms and existing sources.'] },
        { title: 'Enable your team', description: 'Delivery includes knowledge transfer rather than a dashboard your team cannot maintain.', items: ['Document models, measures, refresh processes and ownership.', 'Provide practical training and a roadmap for continued improvement.'] },
      ],
    },
    {
      slug: 'data-platforms-and-etl', title: 'Data Platforms & ETL',
      intro: 'Create dependable data pipelines and platforms that make trusted information available for reporting, operations and analytics.',
      sections: [
        { title: 'Data platform architecture', description: 'We assess your sources, workloads and governance needs before recommending a platform.', items: ['Design lakehouse or warehouse architectures using appropriate Azure, Fabric or Databricks services.', 'Plan ingestion, transformation, storage, lineage and access controls.', 'Consider resilience, monitoring, cost and data lifecycle requirements.'] },
        { title: 'Pipeline delivery', description: 'We help automate manual data movement and transformation.', items: ['Develop and test ETL or ELT pipelines with monitoring and error handling.', 'Introduce data quality checks and repeatable deployment practices.', 'Provide runbooks and support handover to the in-house data team.'] },
      ],
    },
  ],
  'ai-adoption-integration': [
    {
      slug: 'ai-readiness-and-strategy', title: 'AI Readiness & Strategy',
      intro: 'Identify where AI can support your organisation, and establish the foundations for responsible, measurable adoption.',
      sections: [
        { title: 'Discover the right opportunities', description: 'We work with stakeholders to assess business processes and prioritise realistic use cases.', items: ['Map workflows, users, data sources and desired outcomes.', 'Assess feasibility, data readiness, privacy and operational constraints.', 'Compare cloud and local approaches against capability, cost and governance needs.'] },
        { title: 'Build a delivery roadmap', description: 'We help you move from ideas to testable, governed work.', items: ['Define evaluation criteria, success measures and pilot scope.', 'Identify security, ownership and human-review requirements.', 'Produce a prioritised roadmap and support your team through early delivery.'] },
      ],
    },
    {
      slug: 'ai-integration-and-local-models', title: 'AI Integration & Local Models',
      intro: 'Integrate suitable AI capabilities into existing workflows while considering privacy, quality, operating costs and support.',
      sections: [
        { title: 'Architecture and evaluation', description: 'We help compare managed AI services and locally hosted models for your use case.', items: ['Assess deployment options, model requirements and data flows.', 'Develop representative test cases and evaluate quality, latency and cost.', 'Design access controls and review points appropriate to the workflow.'] },
        { title: 'Implementation and handover', description: 'Our engineers can build a pilot or work alongside your team on integration.', items: ['Integrate AI into applications, search or document workflows as appropriate.', 'Document configuration, monitoring and operational responsibilities.', 'Provide knowledge transfer and recommendations for ongoing evaluation.'] },
      ],
    },
  ],
  'custom-software-modernisation': [
    {
      slug: 'bespoke-software-development', title: 'Bespoke Software Development',
      intro: 'Design and build software around the way your organisation works, with transparent delivery and maintainable code your team can own.',
      sections: [
        { title: 'From discovery to design', description: 'We work with users and stakeholders to clarify the problem before choosing a solution.', items: ['Map workflows, user needs and integration requirements.', 'Define a practical scope, architecture and delivery priorities.', 'Plan accessibility, security, testing and operational ownership.'] },
        { title: 'Build and improve', description: 'We can deliver web applications, APIs and integrations alongside your team.', items: ['Develop iteratively with regular demonstrations and feedback.', 'Introduce automated tests and deployment pipelines appropriate to the project.', 'Deliver source code, documentation and hands-on handover.'] },
      ],
    },
    {
      slug: 'legacy-application-modernisation', title: 'Legacy Application Modernisation',
      intro: 'Modernise established applications at a pace that protects business continuity and respects the investment already made.',
      sections: [
        { title: 'Assess and plan', description: 'We review the application estate and agree where change will provide the most value.', items: ['Map dependencies, operational risks and deployment constraints.', 'Evaluate rehosting, replatforming and refactoring options.', 'Plan incremental delivery, testing, cutover and rollback.'] },
        { title: 'Modernise with confidence', description: 'We help deliver the agreed changes without assuming a complete rewrite is necessary.', items: ['Modernise application hosting, APIs and integrations where appropriate.', 'Improve observability, security and release automation.', 'Document the target system and transfer knowledge to your team.'] },
      ],
    },
  ],
  'virtual-cto-embedded-teams': [
    {
      slug: 'virtual-cto-and-technical-strategy', title: 'Virtual CTO & Technical Strategy',
      intro: 'Get experienced technical leadership when you need it, with advice grounded in your business goals and delivery realities.',
      sections: [
        { title: 'Strategy and decision support', description: 'We help leadership teams navigate technology decisions with clarity.', items: ['Review architecture, delivery risks and technical priorities.', 'Develop a technology roadmap aligned to business goals and constraints.', 'Support supplier selection, procurement and architectural decisions.'] },
        { title: 'Practical leadership', description: 'Our consultants can work alongside stakeholders and delivery teams.', items: ['Facilitate planning, governance and communication across teams.', 'Provide independent review of proposals and technical designs.', 'Document decisions and help internal leaders build lasting ownership.'] },
      ],
    },
    {
      slug: 'embedded-teams-and-secondment', title: 'Embedded Teams & Secondment',
      intro: 'Extend your team with hands-on expertise while building capability within your organisation.',
      sections: [
        { title: 'The right support for your team', description: 'We agree roles, responsibilities and ways of working around your delivery needs.', items: ['Provide embedded architecture, engineering or service-management support.', 'Help assess capability gaps and support recruitment or role development.', 'Work collaboratively with internal teams and existing suppliers.'] },
        { title: 'Knowledge transfer and handover', description: 'We plan for a sustainable handover from the start.', items: ['Share decisions and progress throughout delivery.', 'Create practical documentation, runbooks and training.', 'Agree ownership and next steps with your permanent team.'] },
      ],
    },
  ],
};