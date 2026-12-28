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
      slug: 'cloud-modernisation', title: 'Cloud Modernisation',
      intro: 'Modernise your cloud environment with a clear roadmap and practical engineering support. We work alongside your team to improve security, resilience and cost visibility while preparing workloads for future needs.',
      sections: [
        { title: 'Assessment and modernisation roadmap', description: 'We review your current environment, infrastructure and applications to identify where change will deliver the most value.', items: ['Assess workloads, dependencies, operational risks and readiness to support AI workloads.', 'Define a target architecture and a prioritised roadmap with clear sequencing and ownership.', 'Agree an approach to delivery that reflects business needs, constraints and your existing investment.'] },
        { title: 'Cloud governance and security', description: 'We design and implement governance that gives teams the freedom to deliver within appropriate security and compliance boundaries.', items: ['Establish access controls, security policies and automated guardrails suited to your organisation.', 'Improve visibility into resource usage, cost and compliance across your cloud environment.', 'Document policies and responsibilities so your team can maintain them.'] },
        { title: 'FinOps and cost optimisation', description: 'We apply FinOps practices to help reduce waste while respecting your performance and service requirements.', items: ['Set up continuous cost monitoring and review resource usage against agreed budgets.', 'Use AI-assisted anomaly detection and rightsizing recommendations where appropriate.', 'Prioritise improvements with your team, considering cost, performance and resilience trade-offs.'] },
        { title: 'Disaster recovery', description: 'We help protect critical applications and data with recovery arrangements designed around your business needs.', items: ['Assess dependencies and agree recovery objectives for critical workloads.', 'Design and implement scalable backup and recovery processes with automation where appropriate.', 'Test recovery plans and provide runbooks for your operational team.'] },
        { title: 'Infrastructure automation', description: 'We build repeatable infrastructure workflows that make environments easier to provision, manage and evolve.', items: ['Develop infrastructure-as-code pipelines to provision and configure resources consistently.', 'Support automated scaling and deployment processes suited to each workload.', 'Introduce monitoring and, where appropriate, AI-assisted analysis to flag configuration drift and failures for investigation.'] },
        { title: 'High-availability architecture', description: 'Where availability requirements justify it, we design services to remain resilient as demand and conditions change.', items: ['Assess availability, capacity and recovery requirements with stakeholders.', 'Design and implement load balancing, redundancy and automatic failover where appropriate.', 'Validate the architecture and document ongoing monitoring and operational responsibilities.'] },
      ],
    },
    {
      slug: 'well-architected-review', title: 'Well-Architected Review (WAF)',
      intro: 'Understand how your cloud workloads align with recognised architecture guidance and identify practical improvements. We review your environment against the relevant AWS, Azure or Google Cloud well-architected framework, then work with your team on a prioritised path forward.',
      sections: [
        { title: 'Understand your environment', description: 'We begin with your business objectives, existing architecture and operational requirements so the review is grounded in how your services are used.', items: ['Agree the workloads, environments and cloud platforms in scope.', 'Review available architecture documentation, configurations, monitoring and operational practices with your team.', 'Identify business priorities, constraints, dependencies and areas of concern.'] },
        { title: 'Review architecture and operations', description: 'We assess the areas relevant to your workloads using the selected cloud provider’s well-architected guidance.', items: ['Review identity, access, network security and governance controls.', 'Assess resilience, backup, recovery and availability arrangements.', 'Examine performance, capacity and cost-efficiency opportunities alongside operational processes.', 'Consider sustainability and other provider-specific guidance where relevant.'] },
        { title: 'A practical improvement roadmap', description: 'We turn the findings into a clear, sequenced plan that balances risk, cost and delivery effort.', items: ['Document findings, risks, recommendations and the context behind each decision.', 'Prioritise actions with suggested sequencing and ownership for your team.', 'Identify quick wins and longer-term improvements without disrupting critical services.'] },
        { title: 'Support beyond the review', description: 'Our consultants can provide independent advice or work alongside your team to implement agreed improvements.', items: ['Support architecture design, remediation and validation of changes.', 'Provide documentation, runbooks and knowledge transfer.', 'Help establish a repeatable review process as workloads and requirements evolve.'] },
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
      intro: 'Turn fragmented information into useful, governed reporting. We work with stakeholders and data teams to design analytics that support real decisions, using a medallion architecture built with Databricks and Microsoft Fabric together where a governed foundation is needed.',
      relatedService: { slug: 'medallion-data-architecture-implementation', title: 'Medallion Data Architecture Implementation', kicker: 'Build the foundation for reporting', description: 'Explore how we combine Databricks and Microsoft Fabric to ingest source data and refine it through Bronze, Silver and Gold for trusted Power BI reporting.' },
      sections: [
        { title: 'Understand and model your data', description: 'We start with the questions your teams need to answer, then review the data available and whether a medallion architecture using Databricks and Microsoft Fabric together would provide the right foundation.', items: ['Identify reporting requirements, source systems and data ownership.', 'Design reusable Power BI semantic models and data transformations, using governed Gold-layer datasets where this architecture is in place.', 'Assess data quality, refresh needs and appropriate access controls.'] },
        { title: 'Dashboards and self-service reporting', description: 'We design Power BI reporting for the people who will use and maintain it, using Microsoft Fabric alongside Databricks where this architecture is in place.', items: ['Develop interactive dashboards and reports for operational and leadership teams.', 'Configure workspaces, sharing and row-level security where appropriate.', 'Connect Power BI to governed datasets in Microsoft Fabric and Databricks, alongside existing sources where appropriate.'] },
        { title: 'Enable your team', description: 'Delivery includes knowledge transfer rather than a dashboard your team cannot maintain.', items: ['Document models, measures, refresh processes and ownership, including how reporting connects to the governed data foundation.', 'Provide practical training and a roadmap for continued improvement.'] },
      ],
    },
    {
      slug: 'data-platform-implementation-legacy-etl-migration', title: 'Data Platform Implementation & Legacy ETL Migration',
      aliases: ['data-platforms-and-etl'],
      intro: 'Implement a dependable data platform and migrate legacy ETL without losing the business logic your teams rely on. We assess existing pipelines, modernise data movement and transformation, and hand over a governed platform for reporting, operations and analytics.',
      sections: [
        { title: 'Data platform implementation', description: 'We assess your sources, workloads and governance needs, then implement a platform that fits your organisation.', items: ['Design and implement lakehouse or warehouse architectures using Azure services; where a medallion architecture is appropriate, we use Databricks and Microsoft Fabric together.', 'Plan ingestion, transformation, storage, lineage and access controls around your data and business requirements.', 'Consider resilience, monitoring, cost and data lifecycle requirements from the outset.'] },
        { title: 'Assess and plan legacy ETL migration', description: 'We map existing jobs, dependencies and business rules before deciding what to migrate, rebuild or retire.', items: ['Inventory legacy ETL tools, schedules, data sources and downstream reporting dependencies.', 'Document transformation rules, operational risks and migration priorities with your team.', 'Define a phased migration roadmap, including parallel running, reconciliation and rollback options.'] },
        { title: 'Migrate, validate and hand over', description: 'We move legacy pipelines to maintainable, observable workflows without disrupting the people who rely on them.', items: ['Rebuild or migrate ETL and ELT pipelines with monitoring, error handling and repeatable deployment practices.', 'Validate outputs against agreed source and target checks, reconcile differences and test cutover before retiring legacy jobs.', 'Provide runbooks, data quality checks and knowledge transfer so your in-house data team can operate the new platform.'] },
      ],
    },
    {
      slug: 'medallion-data-architecture-implementation', title: 'Medallion Data Architecture Implementation',
      intro: 'Set up source ingestion and a governed Bronze, Silver and Gold medallion architecture using Databricks and Microsoft Fabric together. We connect SaaS APIs and your existing structured or unstructured data, then progressively refine it into trusted information for analytics and AI.',
      diagram: 'medallion',
      relatedService: { slug: 'streamhouse-setup', title: 'Streamhouse setup', kicker: 'Explore real-time data', description: 'Need fresh data for AI agents or operational decisions? Explore how continuous processing extends the medallion approach using Databricks and Microsoft Fabric together, without waiting for scheduled jobs.' },
      sections: [
        { title: 'Connect and ingest your sources', description: 'We assess what is available and set up ingestion through SaaS Open APIs or from existing data stores and files, using Databricks and Microsoft Fabric together.', items: ['Connect SaaS platforms through their Open APIs, using supported authentication, pagination and incremental ingestion where available.', 'Bring in structured data from databases and tables, alongside unstructured data such as documents, files and messages.', 'Configure scheduled or event-driven ingestion as appropriate, with monitoring, retries and access controls.'] },
        { title: 'Bronze: preserve the raw data', description: 'We land source data in a raw layer that retains what arrived and provides a starting point for reprocessing.', items: ['Preserve source formats and useful metadata, including origin and ingestion time.', 'Separate raw storage from downstream refinement and establish retention and access policies.'] },
        { title: 'Silver: clean and enrich', description: 'We turn raw inputs into consistent, usable data while retaining the ability to trace changes back to their sources.', items: ['Apply data quality checks, standardise formats and handle duplicates or invalid records.', 'Join and enrich related records, and make transformations repeatable and observable.'] },
        { title: 'Gold: serve business-ready data', description: 'We curate trusted datasets for reporting, analytics and approved downstream consumers using Databricks and Microsoft Fabric together.', items: ['Model business-ready tables and metrics around the decisions your teams need to make.', 'Publish governed data to dashboards, applications or AI workflows, with clear ownership and access controls.'] },
      ],
    },
    {
      slug: 'streamhouse-setup', title: 'Streamhouse setup',
      intro: 'Set up a streamhouse that continuously captures, transports, transforms, governs and serves data in flight. Extend the familiar Bronze, Silver and Gold medallion architecture using Databricks and Microsoft Fabric together, so AI agents and operational applications can act on fresh, trusted context instead of waiting for yesterday’s insights.',
      diagram: 'streamhouse',
      featured: true,
      featureDescription: 'Extend Bronze, Silver and Gold with continuously flowing data for AI agents, applications and real-time decisions using Databricks and Microsoft Fabric together.',
      sections: [
        { title: 'From scheduled batches to continuous processing', description: 'Traditional medallion architecture refines data through scheduled batch jobs: raw in Bronze, cleaned in Silver and business-ready in Gold. This works well for traditional analytics dashboards, but agentic AI operates at machine speed and cannot afford to wait for the next run. We use Databricks and Microsoft Fabric together to extend that foundation with continuous processing.', items: ['Identify where event-time freshness matters and assess source systems, integrations and existing pipelines.', 'Introduce continuous processing for suitable workloads while retaining batch processing where it still meets business needs.', 'Give AI agents and applications current, contextualised information as events happen, rather than relying on yesterday’s insights.'] },
        { title: 'Capture: detect changes at the source', description: 'Capture is the entry point for raw activity, preserving the role traditionally handled by Bronze.', items: ['Detect transactions, support messages and account updates as they occur.', 'Use change data capture (CDC), connectors or supported APIs where appropriate to bring source events into the flow.'] },
        { title: 'Transport: move durable event streams', description: 'Transport moves and retains changes reliably so downstream processing can continue without losing events or receiving them out of order.', items: ['Design durable event streams with appropriate retention and replay capabilities.', 'Plan ordering and delivery guarantees around the requirements of each source and consumer.'] },
        { title: 'Transform: refine data in motion', description: 'Transform cleans, enriches and shapes incoming data without waiting for a chain of scheduled jobs. It continuously performs Silver and Gold refinement.', items: ['Validate and standardise events, then enrich them with related information such as joining a payment to a customer record.', 'Flag anomalies as they happen and maintain business-ready outputs as new events arrive.'] },
        { title: 'Govern: embed trust throughout the flow', description: 'Governance runs across capture, transport, transformation and serving, not as an after-the-fact step.', items: ['Apply schemas, data quality rules and access controls throughout the flow.', 'Track lineage and provide oversight so continuously updated data remains controlled and trustworthy.'] },
        { title: 'Serve: make fresh data available immediately', description: 'Serve publishes continuously refined, business-ready information to the people and systems that need it as soon as it is ready.', items: ['Deliver current context to AI agents, applications and people, or downstream lakehouses, through appropriate interfaces.', 'Monitor the flow and hand over operating guidance so your team can maintain it as requirements evolve.'] },
      ],
    },
  ],
  'ai-adoption-integration': [
    {
      slug: 'ai-consulting-services', title: 'AI Consulting Services',
      intro: 'Plan, implement and scale AI initiatives with practical support from consultants who work alongside your team. We help align technology and data decisions with your business goals and regulatory requirements. To date, we have delivered 27 end-to-end AI adoption programmes for enterprise teams.',
      sections: [
        { title: 'Assess feasibility and opportunities', description: 'We start with your business objectives and evaluate where AI could deliver value.', items: ['Identify and prioritise use cases with stakeholders and delivery teams.', 'Assess feasibility, data readiness, dependencies, cost and operational constraints.', 'Define success measures, risks and appropriate human oversight.'] },
        { title: 'Build your AI roadmap', description: 'We turn the assessment into a practical plan for adoption, implementation and growth.', items: ['Recommend a sequenced roadmap, from early pilots to wider adoption.', 'Advise on technology selection, data strategy and model deployment options.', 'Consider privacy, security, governance and applicable regulatory requirements throughout the plan.'] },
        { title: 'Implement, evaluate and scale', description: 'Our consultants can advise, embed with your team or support hands-on delivery.', items: ['Help integrate AI capabilities with existing systems and workflows.', 'Evaluate outcomes against agreed measures and address operational risks before scaling.', 'Provide documentation, knowledge transfer and guidance for ongoing ownership.'] },
      ],
    },
    {
      slug: 'ai-chatbot-development', title: 'AI Chatbot Development',
      intro: 'Design and develop conversational AI assistants that help customers and teams find relevant answers. We work alongside you to build chatbots around your users, information and support processes.',
      sections: [
        { title: 'Discover the right use cases', description: 'We start by understanding the conversations your users need to have and where an assistant can add value.', items: ['Review customer requests, existing support workflows and opportunities for automation.', 'Identify suitable knowledge sources, integrations and the limits of what the chatbot should handle.', 'Define success measures, accessibility needs and routes to human support.'] },
        { title: 'Design and develop your chatbot', description: 'We select and integrate appropriate conversational AI capabilities for your requirements.', items: ['Use generative AI, natural language processing or machine learning where they are appropriate to the task.', 'Connect the assistant to approved content and existing systems to provide relevant, context-aware responses.', 'Design clear user journeys, including escalation when the assistant cannot help.'] },
        { title: 'Evaluate, improve and hand over', description: 'We help you test the experience and establish the controls needed to operate it responsibly.', items: ['Evaluate answer quality, response times and common failure cases against representative requests.', 'Consider privacy, access controls and human oversight throughout delivery.', 'Provide documentation, monitoring guidance and knowledge transfer for your team.'] },
      ],
    },
    {
      slug: 'ai-software-development', title: 'AI Software Development Services',
      intro: 'Build AI-powered software tailored to your organisation. We combine practical consultancy and engineering to help you improve workflows, support decisions and connect new capabilities to the systems you already use.',
      sections: [
        { title: 'Shape the solution', description: 'We work with your stakeholders to define a practical scope and understand the data and systems involved.', items: ['Identify opportunities for intelligent automation, analytics and decision support.', 'Assess data readiness, integration needs, security and operational constraints.', 'Agree success measures, delivery priorities and appropriate human review.'] },
        { title: 'Develop and integrate', description: 'Our engineers can build a pilot, extend an existing product or deliver a tailored application alongside your team.', items: ['Design AI-enabled software and integrations around your existing workflows and systems.', 'Develop analytics and automation capabilities using approaches suited to the problem.', 'Plan for scalability, reliability, testing and maintainable deployment.'] },
        { title: 'Evaluate and enable your team', description: 'We focus on measurable results and a solution your organisation can maintain after handover.', items: ['Test outputs against representative scenarios and agreed success measures.', 'Document data flows, operating procedures, monitoring and ownership.', 'Provide knowledge transfer and a roadmap for continued improvement.'] },
      ],
    },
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
      slug: 'technical-recruitment-and-contractor-alignment', title: 'Technical Recruitment & Temporary Contractor Alignment',
      intro: 'Find the technical skills your organisation needs, whether you are building a permanent team or seeking temporary support for a delivery programme. Recruitment support and contractor alignment are subject to availability; we discuss your requirements and confirm what support is available before making any commitments.',
      sections: [
        { title: 'Define the skills and roles you need', description: 'We work with your stakeholders to understand the work, the existing team and the capabilities required.', items: ['Review delivery priorities, technical capability gaps and team structure.', 'Help define role responsibilities, relevant skills and practical selection criteria.', 'Consider how permanent hires and temporary support could complement your existing team.'] },
        { title: 'Technical recruitment support', description: 'We can support your recruitment process with a technical perspective, subject to availability.', items: ['Help develop role descriptions and interview or assessment criteria.', 'Support technical interviews and provide feedback against agreed requirements.', 'Advise on onboarding, role alignment and development needs for new team members.'] },
        { title: 'Temporary contractor alignment', description: 'Where suitable people are available, we can help align temporary contractor support to your project and team.', items: ['Discuss the required expertise, scope, working arrangements and expected duration.', 'Help assess the suitability and availability of potential contractor support.', 'Agree responsibilities and handover expectations before an engagement begins; availability is not guaranteed.'] },
        { title: 'Working alongside your organisation', description: 'Our approach is collaborative and designed to support lasting ownership within your team.', items: ['Coordinate with your hiring managers, delivery leads and existing suppliers.', 'Support knowledge transfer and clear documentation during an engagement.', 'Review progress and next steps with your team as requirements change.'] },
      ],
    },
    {
      slug: 'saas-to-saas-transition-support', title: 'SaaS-to-SaaS Transition Support',
      intro: 'Moving from one SaaS platform to another takes more than selecting a replacement. We provide project ownership, Kanban delivery management and technical guidance throughout the transition, working alongside your team and suppliers.',
      sections: [
        { title: 'Discovery and transition planning', description: 'We help you understand the current service, the target platform and the work needed to move between them.', items: ['Review business processes, users, data, integrations and contractual dependencies.', 'Identify migration risks, responsibilities, acceptance criteria and key decisions with stakeholders.', 'Build a practical transition plan covering delivery, testing, cutover and handover.'] },
        { title: 'Project ownership and Kanban delivery', description: 'We provide a clear point of ownership and a transparent way to manage the work from discovery through to go-live.', items: ['Maintain a Kanban board with priorities, progress, blockers and ownership visible to stakeholders.', 'Coordinate internal teams, outgoing and incoming SaaS providers, and other suppliers.', 'Facilitate regular updates, manage dependencies and track risks, decisions and actions.'] },
        { title: 'Technical guidance and migration assurance', description: 'We support the technical decisions and coordination required for a reliable transition.', items: ['Review data export, mapping, migration and validation requirements with the relevant providers.', 'Assess identity, access, integrations, security and reporting needs for the target service.', 'Plan testing, user acceptance, cutover and contingency arrangements with your team and suppliers.'] },
        { title: 'A practical example: practice management', description: 'A move between practice management platforms can involve sensitive business data, established workflows and several suppliers.', items: ['Coordinate the transition of records and associated workflows between the outgoing and incoming platforms.', 'Help stakeholders agree how integrations, permissions and reporting will work in the new service.', 'Support readiness reviews, knowledge transfer and operational handover after go-live.'] },
      ],
    },
    {
      slug: 'virtual-cto-and-technical-strategy', title: 'Virtual CTO & Technical Strategy',
      intro: 'Get experienced technical leadership when you need it, with advice grounded in your business goals and delivery realities.',
      sections: [
        { title: 'Strategy and decision support', description: 'We help leadership teams navigate technology decisions with clarity.', items: ['Review architecture, delivery risks and technical priorities.', 'Develop a technology roadmap aligned to business goals and constraints.', 'Support supplier selection, procurement and architectural decisions.'] },
        { title: 'Practical leadership', description: 'Our consultants can work alongside stakeholders and delivery teams.', items: ['Facilitate planning, governance and communication across teams.', 'Provide independent review of proposals and technical designs.', 'Document decisions and help internal leaders build lasting ownership.'] },
      ],
    },
    {
      slug: 'embedded-teams-and-secondment', title: 'Embedded Teams',
      intro: 'Extend your team with hands-on expertise while building capability within your organisation.',
      sections: [
        { title: 'The right support for your team', description: 'We agree roles, responsibilities and ways of working around your delivery needs.', items: ['Provide embedded architecture, engineering or service-management support.', 'Help assess capability gaps and support recruitment or role development.', 'Work collaboratively with internal teams and existing suppliers.'] },
        { title: 'Knowledge transfer and handover', description: 'We plan for a sustainable handover from the start.', items: ['Share decisions and progress throughout delivery.', 'Create practical documentation, runbooks and training.', 'Agree ownership and next steps with your permanent team.'] },
      ],
    },
  ],
};